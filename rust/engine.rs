//! Slat motion and shape engine. No std, no allocator, no wasm-bindgen.
//! Springs are stored as separate arrays so the compiler can move four at a time (SIMD).
#![no_std]
#![allow(static_mut_refs)]

const N: usize = 8192;

static mut X: [f32; N] = [0.0; N]; // position
static mut V: [f32; N] = [0.0; N]; // velocity
static mut T: [f32; N] = [0.0; N]; // target
static mut K: [f32; N] = [0.0; N]; // stiffness
static mut C: [f32; N] = [0.0; N]; // damping

// JavaScript reads and writes these arrays directly, so nothing is copied per frame.
#[no_mangle]
pub extern "C" fn x() -> *mut f32 {
    unsafe { X.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn v() -> *mut f32 {
    unsafe { V.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn t() -> *mut f32 {
    unsafe { T.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn k() -> *mut f32 {
    unsafe { K.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn c() -> *mut f32 {
    unsafe { C.as_mut_ptr() }
}

/// Advance springs `from..to` by `dt` seconds in `sub` small steps.
/// Returns how many are still moving, so the page can stop its loop at zero.
#[no_mangle]
pub extern "C" fn step(from: usize, to: usize, dt: f32, sub: u32) -> u32 {
    let to = if to > N { N } else { to };
    if from >= to || sub == 0 {
        return 0;
    }
    let h = dt / sub as f32;
    let mut awake = 0u32;
    unsafe {
        let (x, v) = (X.as_mut_ptr(), V.as_mut_ptr());
        let (t, k, c) = (T.as_ptr(), K.as_ptr(), C.as_ptr());
        let mut s = 0;
        while s < sub {
            let mut i = from;
            while i < to {
                let a = (*t.add(i) - *x.add(i)) * *k.add(i) - *v.add(i) * *c.add(i);
                let nv = *v.add(i) + a * h;
                *v.add(i) = nv;
                *x.add(i) += nv * h;
                i += 1;
            }
            s += 1;
        }
        let mut i = from;
        while i < to {
            let d = *t.add(i) - *x.add(i);
            let w = *v.add(i);
            if d < 0.002 && d > -0.002 && w < 0.02 && w > -0.02 {
                *x.add(i) = *t.add(i);
                *v.add(i) = 0.0;
            } else {
                awake += 1;
            }
            i += 1;
        }
    }
    awake
}

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

/* ---------------------------------------------------------------- shapes
Distance field of many squircle-cornered boxes, blended with a smooth
minimum so close shapes grow a neck and join. Four pixels at a time. */
use core::arch::wasm32::*;

const BOXES: usize = 256;
const CELLS: usize = 65536;
static mut SOFT: f32 = 0.42; // set from --sl-soft by shape.ts; 0.42 matches corner-shape: superellipse(1.32), 0 is a true circle
static mut B: [f32; BOXES * 6] = [0.0; BOXES * 6]; // cx, cy, half width, half height, radius, blend
const HULLS: usize = 1024;
static mut H: [f32; HULLS * 6] = [0.0; HULLS * 6]; // cx, cy, half width, half height, radius, unused: the room each joint may use
static mut F: [f32; CELLS + 4] = [0.0; CELLS + 4];

#[no_mangle]
pub extern "C" fn boxes() -> *mut f32 {
    unsafe { B.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn hulls() -> *mut f32 {
    unsafe { H.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn cells() -> *mut f32 {
    unsafe { F.as_mut_ptr() }
}

#[no_mangle]
pub extern "C" fn soften(v: f32) {
    unsafe { SOFT = v }
}

/// Distance from four points to one box with soft, continuous corners.
#[inline(always)]
unsafe fn shape(x: v128, y: v128, p: *const f32) -> v128 {
    let zero = f32x4_splat(0.0);
    let r = f32x4_splat(*p.add(4));
    let qx = f32x4_add(
        f32x4_sub(
            f32x4_abs(f32x4_sub(x, f32x4_splat(*p))),
            f32x4_splat(*p.add(2)),
        ),
        r,
    );
    let qy = f32x4_add(
        f32x4_sub(
            f32x4_abs(f32x4_sub(y, f32x4_splat(*p.add(1)))),
            f32x4_splat(*p.add(3)),
        ),
        r,
    );
    let (ax, ay) = (f32x4_max(qx, zero), f32x4_max(qy, zero));
    let (x2, y2) = (f32x4_mul(ax, ax), f32x4_mul(ay, ay));
    // between a circle and a fourth-power corner: soft, and curvature eases into the straight side
    let four = f32x4_sqrt(f32x4_sqrt(f32x4_add(f32x4_mul(x2, x2), f32x4_mul(y2, y2))));
    let two = f32x4_sqrt(f32x4_add(x2, y2));
    let len = f32x4_add(
        f32x4_mul(four, f32x4_splat(SOFT)),
        f32x4_mul(two, f32x4_splat(1.0 - SOFT)),
    );
    f32x4_sub(f32x4_add(len, f32x4_min(f32x4_max(qx, qy), zero)), r)
}

/// Fill `w` by `h` samples, `gap` apart, starting at (`ox`, `oy`).
#[no_mangle]
pub extern "C" fn field(n: usize, hulls: usize, w: usize, h: usize, gap: f32, ox: f32, oy: f32) {
    if n > BOXES || hulls > HULLS || w * h > CELLS {
        return;
    }
    let zero = f32x4_splat(0.0);
    let quarter = f32x4_splat(0.25);
    let lanes = f32x4(0.0, 1.0, 2.0, 3.0);
    unsafe {
        let (b, u, out) = (B.as_ptr(), H.as_ptr(), F.as_mut_ptr());
        let mut j = 0;
        while j < h {
            let y = f32x4_splat(oy + j as f32 * gap);
            let mut i = 0;
            while i < w {
                let x = f32x4_add(
                    f32x4_splat(ox + i as f32 * gap),
                    f32x4_mul(lanes, f32x4_splat(gap)),
                );
                let mut d = f32x4_splat(1e6);
                let mut s = 0;
                while s < n {
                    let p = b.add(s * 6);
                    let e = shape(x, y, p);
                    let k = f32x4_splat(*p.add(5));
                    let m = f32x4_max(f32x4_sub(k, f32x4_abs(f32x4_sub(d, e))), zero);
                    let dip = f32x4_mul(f32x4_div(f32x4_mul(m, m), k), quarter);
                    d = f32x4_sub(f32x4_min(d, e), dip);
                    s += 1;
                }
                // a joint never swells past the outline its two shapes share, so straight sides stay straight
                let mut room = f32x4_splat(1e6);
                let mut s = 0;
                while s < hulls {
                    room = f32x4_min(room, shape(x, y, u.add(s * 6)));
                    s += 1;
                }
                d = f32x4_max(d, room);
                v128_store(out.add(j * w + i) as *mut v128, d);
                i += 4;
            }
            j += 1;
        }
    }
}
