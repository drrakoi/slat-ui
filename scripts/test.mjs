import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { test } from "node:test"
import { createRequire } from "node:module"
import { build } from "esbuild"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { reference } from "./reference.mjs"
import { slug } from "./examples.mjs"

const docs = reference()
const dir = mkdtempSync(join(tmpdir(), "slat-examples-"))
try {
  const examples = { ...docs.examples, ...docs.patterns }
  for (const [name, code] of Object.entries(examples)) writeFileSync(join(dir, name + ".tsx"), code)
  const config = join(dir, "tsconfig.json")
  writeFileSync(
    config,
    JSON.stringify({
      extends: resolve("tsconfig.json"),
      compilerOptions: {
        typeRoots: [resolve("node_modules/@types")],
        paths: {
          "@/components/slat/*": [resolve("src/*")],
          react: [resolve("node_modules/@types/react")],
          "react/*": [resolve("node_modules/@types/react/*")],
        },
      },
      include: ["*.tsx"],
    }),
  )
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "-p", config], { stdio: "inherit" })
  console.log(Object.keys(examples).length, "standalone snippets type-checked")
} finally {
  rmSync(dir, { recursive: true, force: true })
}

async function bundle(entry) {
  const result = await build({
    entryPoints: [entry],
    platform: "node",
    format: "cjs",
    packages: "external",
    bundle: true,
    write: false,
    jsx: "automatic",
  })
  const module = { exports: {} }
  new Function("module", "require", result.outputFiles[0].text)(module, createRequire(import.meta.url))
  return module.exports
}
const { names, map, search, symbol } = await bundle("demo/catalog.ts")
const { Collection, Cluster, Pressable, Reveal, VisuallyHidden } = await bundle("src/index.ts")
const registry = new Set(JSON.parse(readFileSync("registry/registry.json", "utf8")).items.map((i) => i.name))
test("catalog entries and patterns have examples, declarations and installs", () => {
  for (const n of names) {
    assert.ok(docs.examples[symbol(n)], n)
    assert.ok(docs.api[n === "Toast" ? "report" : symbol(n)], n)
    assert.ok(registry.has(slug(n)), n)
    assert.ok(map[n].usage, n)
    assert.equal(search(n)[0][1][0], n)
  }
  for (const p in docs.patterns) assert.ok(registry.has("pattern-" + slug(p)), p)
})
test("task searches, aliases and saved filters", () => {
  for (const [query, expected] of Object.entries({
    modal: "Dialog",
    segmented: "Select",
    autocomplete: "Combobox",
    notification: "Toast",
    "choose one of three options": "Radio Group",
    "collect information conversationally": "Sentence",
    "edit without leaving the page": "Sheet",
    "select a large number on mobile": "Tape",
    "confirm a dangerous action": "Alert Dialog",
    "search thousands of customers": "Combobox",
    input_otp: "Input OTP",
  })) {
    assert.ok(
      search(query)
        .flatMap(([, items]) => items)
        .includes(expected),
      query,
    )
  }
  assert.deepEqual(search("modal", ["Select"]), [])
  assert.deepEqual(search("modal", ["Dialog"]), [["Results", ["Dialog"]]])
})
test("selection primitives preserve native controls and accessible names", () => {
  const options = [
    { value: "", label: "None" },
    { value: "b", label: "Blue", disabled: true },
  ]
  const one = renderToStaticMarkup(createElement(Collection, { label: "Ink", options }))
  assert.match(one, /aria-label="Ink"/)
  assert.match(one, /type="radio"/)
  assert.doesNotMatch(one, /checked=""/)
  const many = renderToStaticMarkup(
    createElement(Cluster, { label: "Ink", options, selection: "multiple", defaultValue: [""] }),
  )
  assert.match(many, /type="checkbox"/)
  assert.match(many, /data-fuse="true"/)
  assert.match(many, /checked=""/)
  assert.match(many, /disabled=""/)
})
test("closed reveals are inert and pressables default to non-submitting buttons", () => {
  assert.match(renderToStaticMarkup(createElement(Reveal, { open: false }, "More")), /inert=""/)
  const button = renderToStaticMarkup(
    createElement(Pressable, null, createElement(VisuallyHidden, null, "Save")),
  )
  assert.match(button, /type="button"/)
  assert.match(button, /class="sl-vh">Save/)
})
