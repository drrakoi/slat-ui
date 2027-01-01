// Slat's offline catalog. The manifest holds the dependency graph and each entry owns its sources.
import { mkdirSync, readFileSync as read, writeFileSync as write } from "node:fs"
import { examples, modules, slug } from "./examples.mjs"

const map = JSON.parse(read("scripts/map.json", "utf8"))
const { version } = JSON.parse(read("package.json", "utf8"))
const check = process.argv.includes("--check")
if (!check) mkdirSync("registry", { recursive: true })

function output(name, value) {
  const path = `registry/${name}.json`
  const content = JSON.stringify(value, null, 2) + "\n"
  if (!check) write(path, content)
  else if (read(path, "utf8") !== content) throw Error("Stale " + path + ". Run npm run registry")
}

const entries = new Map()
function add(name, kind, title, sources = {}, requires = [], description = "") {
  if (!/^[a-z0-9-]+$/.test(name) || name === "registry" || entries.has(name))
    throw Error("Invalid or duplicate Slat entry " + name)
  const dependencies = new Set(requires)
  for (const [file, source] of Object.entries(sources)) {
    if (file.endsWith(".css")) continue
    for (const [, mod] of source.matchAll(/from ["']\.\/(\w+)["']/g)) dependencies.add(mod)
  }
  const item = { name, kind, title, description, requires: [...dependencies], files: Object.keys(sources) }
  entries.set(name, { item, sources })
}

const source = (file) => read("src/" + file, "utf8")
for (const mod of modules) {
  const file = mod + (mod === "core" || mod === "shape" ? ".ts" : ".tsx")
  const files = { [file]: source(file) }
  if (mod === "core") files["slat.css"] = source("slat.css")
  add(mod, "module", mod, files)
}
for (const [title, info] of Object.entries(map)) {
  const name = slug(title)
  if (name === info.module) {
    const { item } = entries.get(name)
    item.title = title
    item.description = info.description
  } else add(name, "component", title, {}, [info.module], info.description)
}
add("all", "library", "All Slat modules", { "index.ts": source("index.ts") }, modules)
for (const [name, code] of Object.entries(examples("patterns"))) {
  const id = "pattern-" + slug(name)
  add(id, "pattern", name.replace(/([a-z])([A-Z])/g, "$1 $2"), {
    [id + ".tsx"]: code.replaceAll("@/components/slat/", "./"),
  })
}
for (const { item } of entries.values()) {
  for (const dep of item.requires)
    if (!entries.has(dep)) throw Error(`Unknown Slat module ${dep} required by ${item.name}`)
}
for (const [name, entry] of entries) output(name, entry)
output("registry", { format: "slat/v1", version, items: Array.from(entries.values(), (entry) => entry.item) })
console.log(`Slat ${version} · ${entries.size} entries`)
