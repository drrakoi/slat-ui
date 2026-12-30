// Prints CSS linear() curves for real springs. z = damping ratio; the curve ends when it has settled.
export const spring = (z, n = 36) => {
  const f = (t) => {
    const w = Math.sqrt(1 - z * z)
    return 1 - Math.exp(-z * t) * (Math.cos(w * t) + (z / w) * Math.sin(w * t))
  }
  let end = 1
  for (let t = 0; t < 40; t += 0.05) if (Math.abs(f(t) - 1) > 0.002) end = t
  return `linear(${Array.from({ length: n + 1 }, (_, i) => (i === n ? 1 : +f((i / n) * end).toFixed(3))).join(", ")})`
}
if (process.argv[1].endsWith("springs.mjs"))
  console.log({ smooth: spring(0.92), snappy: spring(0.8), bouncy: spring(0.58) })
