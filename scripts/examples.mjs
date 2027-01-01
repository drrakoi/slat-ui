import { readFileSync } from "node:fs"

export const slug = (name) =>
  name
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replaceAll(" ", "-")
const read = (path) => readFileSync(path, "utf8")
export const modules = [...read("src/index.ts").matchAll(/export \* from "\.\/(\w+)"/g)].map((m) => m[1])
const owners = new Map()
for (const mod of modules) {
  const source = read(`src/${mod}.${["shape", "core"].includes(mod) ? "ts" : "tsx"}`)
  for (const [, name] of source.matchAll(/export (?:async )?(?:const|function|type) (\w+)/g))
    owners.set(name, mod)
}
export function examples(file) {
  const source = read(`demo/${file}.tsx`)
  // Each exported function is self-contained. Resolve its imports from the library barrel.
  return Object.fromEntries(
    source
      .split(/^export function /m)
      .slice(1)
      .map((part) => {
        const name = part.match(/^\w+/)[0]
        const hooks = [...new Set(part.match(/\buse(?:State|Effect|Ref|Id)\b/g))]
        let imports = hooks.length ? `import { ${hooks.join(", ")} } from "react"\n` : ""
        const grouped = new Map()
        const body = part.trim().replace(/\bS\.(\w+)/g, (_, symbol) => {
          const mod = owners.get(symbol)
          if (!mod) throw Error("Unknown symbol " + symbol)
          if (!grouped.has(mod)) grouped.set(mod, new Set())
          grouped.get(mod).add(symbol === "TraceStep" ? "type TraceStep" : symbol)
          return symbol
        })
        for (const [mod, symbols] of grouped)
          imports += `import { ${[...symbols].join(", ")} } from "@/components/slat/${mod}"\n`
        const declaration = file === "patterns" ? body : body.replace(/^\w+/, name + "Example")
        const code = '"use client"\n' + imports + "\nexport function " + declaration
        return [name, code]
      }),
  )
}
