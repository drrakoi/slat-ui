// Builds registry/*.json in the shadcn registry format. Run: npm run registry
import { mkdirSync, readFileSync as read, writeFileSync as write } from "node:fs"
import { examples, modules as files, slug } from "./examples.mjs"

const map = JSON.parse(read("scripts/map.json", "utf8"))
mkdirSync("registry", { recursive: true })
const file = (n) => ({
  path: `src/${n}`,
  content: read(`src/${n}`, "utf8"),
  type: "registry:component",
  target: `components/slat/${n}`,
})
const items = files.map((f) => {
  const src = read(`src/${f}.${f === "core" || f === "shape" ? "ts" : "tsx"}`, "utf8")
  const deps = [...new Set([...src.matchAll(/from "\.\/(\w+)"/g)].map((m) => "@slat/" + m[1]))]
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: f,
    type: "registry:component",
    title: `Slat ${f}`,
    dependencies: [],
    registryDependencies: deps,
    files:
      f === "core" ? [file("core.ts"), file("slat.css")] : [file(f === "shape" ? "shape.ts" : `${f}.tsx`)],
  }
})
for (const [n, { module: f, description: d }] of Object.entries(map))
  if (slug(n) !== f)
    items.push({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug(n),
      type: "registry:component",
      title: n,
      description: d,
      registryDependencies: ["@slat/" + f],
      files: [],
    })
items.push({
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "all",
  type: "registry:component",
  title: "All of Slat",
  registryDependencies: files.map((f) => "@slat/" + f),
  files: [file("index.ts")],
})
for (const [name, content] of Object.entries(examples("patterns"))) {
  const id = "pattern-" + slug(name)
  const path = "components/slat/" + id + ".tsx"
  items.push({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: id,
    title: name,
    type: "registry:component",
    registryDependencies: [...content.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(
      (m) => "@slat/" + m[1],
    ),
    files: [
      {
        path,
        target: path,
        type: "registry:component",
        content: content.replaceAll("@/components/slat/", "./"),
      },
    ],
  })
}
const ids = new Set(items.map((i) => i.name))
if (ids.size !== items.length) throw Error("Duplicate registry names")
for (const item of items)
  for (const dep of item.registryDependencies)
    if (!ids.has(dep.slice(6))) throw Error("Unknown dependency " + dep)
function output(path, content) {
  if (process.argv.includes("--check")) {
    if (read(path, "utf8") !== content) throw Error("Stale " + path + ". Run npm run registry")
  } else write(path, content)
}
for (const i of items) output(`registry/${i.name}.json`, JSON.stringify(i, null, 2))
output(
  "registry/registry.json",
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "slat",
      homepage: "https://example.com",
      items: items.map(({ $schema, files, ...i }) => ({ ...i, files: files.map(({ content, ...f }) => f) })),
    },
    null,
    2,
  ),
)
console.log(items.length, "items")
