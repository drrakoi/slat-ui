import map from "../scripts/map.json"

export { map }
export type ComponentName = keyof typeof map
export const names = Object.keys(map) as ComponentName[]
export const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-")
export const link = (n: string) => "#components/" + slug(n)
export const symbol = (n: string) => n.replaceAll(" ", "")
export const normalize = (s: string) => s.toLowerCase().replace(/[\s_-]/g, "")
export const sets = [...new Set(names.map((n) => map[n].category))].map(
  (k) => [k, names.filter((n) => map[n].category === k)] as const,
)
const index = names.map((n) => {
  const { keywords, description, usage, category, primitives } = map[n]
  return {
    n,
    title: normalize(n),
    aliases: normalize(keywords),
    body: normalize([description, usage, category, ...primitives].join(" ")),
  }
})
export function search(q: string, allowed: ComponentName[] = names): [string, ComponentName[]][] {
  const available = new Set(allowed)
  const query = normalize(q)
  if (!query)
    return sets
      .map(([k, list]): [string, ComponentName[]] => [k, list.filter((n) => available.has(n))])
      .filter(([, list]) => list.length)
  const terms = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !["a", "an", "the", "of", "to", "for", "i", "want", "with", "and", "in"].includes(t))
  const matches = index
    .filter(({ n }) => available.has(n))
    .map(({ n, title, aliases, body }) => {
      const score =
        title === query
          ? 100
          : title.startsWith(query)
            ? 90
            : title.includes(query)
              ? 80
              : aliases.includes(query)
                ? 70
                : body.includes(query)
                  ? 60
                  : terms.length &&
                      terms.every((t) => title.includes(t) || aliases.includes(t) || body.includes(t))
                    ? 40
                    : 0
      return { n, score }
    })
    .filter((m) => m.score)
    .sort((a, b) => b.score - a.score)
  return matches.length ? [["Results", matches.map((m) => m.n)]] : []
}
