import { symbol } from "./catalog"

declare const SLAT_DOCS: {
  examples: Record<string, string>
  api: Record<string, string>
  patterns: Record<string, string>
}
export const docs = SLAT_DOCS
export type Values = Record<string, string | number | boolean>
export function defaults(key: string): Values {
  const params = docs.examples[key]!.split("= {}")[0]!
  return Object.fromEntries(
    [...params.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([, name, value]) => [
      name,
      JSON.parse(value!),
    ]),
  )
}
export function snippet(name: string, values: Values = {}) {
  const key = symbol(name)
  const code = docs.examples[key]!
  return code.replace(
    /(export function \w+\()([^]*?)(\) \{)/,
    (_, start, args, end) =>
      start +
      args.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g, (s: string, k: string) =>
        Object.hasOwn(values, k) ? k + " = " + JSON.stringify(values[k]) : s,
      ) +
      end,
  )
}
