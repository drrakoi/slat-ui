import { useEffect, useRef, useState } from "react"
import * as S from "../src"

const ranges = {
  hue: ["Accent hue", 0, 360, 288],
  chroma: ["Chroma %", 0, 130, 100],
  size: ["Type size", 12, 22, 15],
  space: ["Spacing unit", 2, 8, 4],
  radius: ["Card radius", 8, 44, 30],
  contrast: ["Surface tint %", 0, 18, 4],
  depth: ["Press depth %", 0, 16, 6],
  reach: ["Connection reach", 1, 96, 42],
  stiffness: ["Stiffness", 100, 800, 420],
  damping: ["Damping", 10, 65, 34],
  speed: ["Playback %", 20, 150, 100],
} as const
type Key = keyof typeof ranges
type Settings = Record<Key, number>
const initial = Object.fromEntries(Object.entries(ranges).map(([key, r]) => [key, r[3]])) as Settings

function Motion({ v, overlay, still, run }: { v: Settings; overlay: boolean; still: boolean; run: number }) {
  const path = useRef<SVGPathElement>(null)
  const guide = useRef<SVGRectElement>(null)
  useEffect(() => {
    const speed = v.speed / 100
    const paint = () => {
      const x = 248 - 150 * S.clamp(spring.get(), 0, 1.1)
      const blob = { x: 20, y: 46, w: 66, h: 66, r: v.radius, k: v.reach }
      path.current?.setAttribute("d", S.outline([blob, { ...blob, x }]))
      guide.current?.setAttribute("x", String(x))
    }
    const spring = S.makeSpring(0, paint, v.stiffness * speed * speed, v.damping * speed)
    paint()
    if (still) spring.jump(1)
    else spring.to(1)
    return () => spring.end()
  }, [v, run, still])
  return (
    <svg viewBox="0 0 336 158" width="100%" role="img" aria-label="Two surfaces coming together">
      <path ref={path} fill="var(--sl-act)" />
      <g visibility={overlay ? "visible" : "hidden"} fill="none" stroke="var(--sl-ink)" strokeDasharray="4 3">
        <rect x="20" y="46" width="66" height="66" />
        <rect ref={guide} y="46" width="66" height="66" />
      </g>
    </svg>
  )
}
export function Playground({ motion }: { motion: boolean }) {
  const [v, set] = useState(initial)
  const [overlay, show] = useState(true)
  const [still, reduce] = useState(false)
  const [run, replay] = useState(0)
  const [font, type] = useState("Onest")
  const fontFamily =
    font === "Onest"
      ? '"Onest Variable", system-ui, sans-serif'
      : font === "Serif"
        ? "Georgia, serif"
        : "ui-monospace, monospace"
  const vars: Record<string, string> = {
    "--sl-hue": String(v.hue),
    "--sl-chroma": String(v.chroma / 100),
    "--sl-size": v.size + "px",
    "--sl-font": fontFamily,
    "--sl-r-card": v.radius + "px",
    "--sl-press-depth": String(1 - v.depth / 100),
    "--sl-act": `light-dark(oklch(0.505 ${(v.chroma * 0.00179).toFixed(4)} ${v.hue}), oklch(0.515 ${(v.chroma * 0.00172).toFixed(4)} ${v.hue}))`,
    "--sl-surface-default": `color-mix(in oklab, var(--sl-act) ${v.contrast}%, var(--sl-sheet))`,
    ...Object.fromEntries([1, 2, 3, 4, 6].map((n) => ["--sl-space-" + n, n * v.space + "px"])),
  }
  const settings = (
    motion
      ? ["stiffness", "damping", "reach", "radius", "depth", "speed"]
      : ["hue", "chroma", "size", "space", "radius", "contrast", "depth"]
  ) as Key[]
  return (
    <div className="page handbook">
      <h1>Playground</h1>
      <S.Inline>
        <a href="#playground" className="chip" aria-current={!motion ? "page" : undefined}>
          Token studio
        </a>
        <a className="chip" href="#playground/motion" aria-current={motion ? "page" : undefined}>
          Motion lab
        </a>
      </S.Inline>
      <section className="bench">
        <div className="demo" style={{ ...vars, fontFamily, fontSize: v.size }}>
          <div className="specimen">
            {motion ? (
              <S.Stack>
                <Motion v={v} overlay={overlay} still={still} run={run} />
                <S.Inline>
                  <S.Button tone="act" onClick={() => replay(run + 1)}>
                    Replay
                  </S.Button>
                  <S.Switch
                    label="Geometry"
                    checked={overlay}
                    onCheckedChange={show}
                    on="Geometry"
                    off="Geometry"
                  />
                  <S.Switch
                    label="Reduce motion"
                    checked={still}
                    onCheckedChange={reduce}
                    on="Reduced"
                    off="Reduce motion"
                  />
                </S.Inline>
                <small>Playback respects your system motion preference.</small>
              </S.Stack>
            ) : (
              <S.Surface padding="xl">
                <S.Stack gap="lg">
                  <small>STUDIO / 03</small>
                  <strong style={{ fontSize: "1.65em" }}>Proof settings</strong>
                  <S.Field label="Project">
                    <S.Input defaultValue="Spring catalogue" />
                  </S.Field>
                  <S.Select
                    label="Stock"
                    options={["Cotton", "Card", "Kraft"].map((label) => ({ label, value: label }))}
                  />
                  <S.Checkbox defaultChecked>Email me a proof</S.Checkbox>
                  <S.Button tone="act" onRun={async () => "Saved"}>
                    Save settings
                  </S.Button>
                </S.Stack>
              </S.Surface>
            )}
          </div>
        </div>
        <div className="knobs">
          <S.Inline>
            <strong>{motion ? "Motion" : "Tokens"}</strong>
            <S.Button
              tone="quiet"
              onClick={() => {
                set(initial)
                type("Onest")
                show(true)
                reduce(false)
              }}
            >
              Reset
            </S.Button>
          </S.Inline>
          {!motion && (
            <S.Picker
              label="Typeface"
              value={font}
              onValueChange={type}
              options={["Onest", "Serif", "Mono"].map((label) => ({ label, value: label }))}
            />
          )}
          {settings.map((k) => (
            <label className="tuner" key={k}>
              {ranges[k][0]}
              <span aria-hidden="true">{v[k]}</span>
              <input
                aria-label={ranges[k][0]}
                type="range"
                min={ranges[k][1]}
                max={ranges[k][2]}
                value={v[k]}
                onChange={(e) => set({ ...v, [k]: Number(e.target.value) })}
              />
            </label>
          ))}
        </div>
      </section>
      <S.CodeBlock
        title={motion ? "Spring and geometry settings" : "Theme CSS"}
        code={
          motion
            ? `const speed = ${v.speed / 100}
const spring = makeSpring(0, paint, ${v.stiffness} * speed ** 2, ${v.damping} * speed)
const geometry = { r: ${v.radius}, k: ${v.reach} }
// Call spring.end() on cleanup.`
            : `:root {\n${Object.entries(vars)
                .map(([k, value]) => "  " + k + ": " + value + ";")
                .join("\n")}\n}`
        }
      />
    </div>
  )
}
