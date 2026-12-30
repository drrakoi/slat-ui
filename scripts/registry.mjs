// Builds registry/*.json in the shadcn registry format. Run: npm run registry
import { readFileSync as read, writeFileSync as write, mkdirSync } from "node:fs"
const map = JSON.parse(read("scripts/map.json", "utf8"))
const files = [
  "core",
  "shape",
  "motion",
  "icons",
  "join",
  "fold",
  "action",
  "text",
  "choice",
  "number",
  "stage",
  "panels",
  "table",
  "date",
  "show",
  "chat",
  "form",
  "sentence",
  "report",
]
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
const slug = (n) => n.toLowerCase().replaceAll(" ", "-")
for (const [n, [f, d]] of Object.entries(map))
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
for (const i of items) write(`registry/${i.name}.json`, JSON.stringify(i, null, 2))
write(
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
