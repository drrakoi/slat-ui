import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { test } from "node:test"
import { build } from "esbuild"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { slug } from "./examples.mjs"
import { reference } from "./reference.mjs"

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
const {
  Collection,
  Cluster,
  Pressable,
  Reveal,
  VisuallyHidden,
  ProofCompare,
  Allocation,
  rebalance,
  Field,
  Input,
} = await bundle("src/index.ts")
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
test("allocations conserve the total, honor locks and distribute remainders deterministically", () => {
  const make = (amounts) =>
    amounts.map((amount, index) => ({ id: String(index), label: String(index), amount, locked: index === 3 }))
  const amounts = (items) => items.map((i) => i.amount)
  for (const original of [
    [50, 30, 20, 4],
    [100, 0, 0, 3],
    [1, 1, 1, 1],
    [0, 0, 0, 10],
    [Number.MAX_SAFE_INTEGER - 20, 10, 10, 0],
  ]) {
    const shares = make(original)
    for (const v of [-5, 0, 1, 2.3, 37, 90, 1000, Number.MAX_SAFE_INTEGER]) {
      const result = rebalance(shares, "0", v)
      assert.equal(
        result.reduce((s, i) => s + i.amount, 0),
        original.reduce((a, b) => a + b),
      )
      assert.equal(result[3].amount, original[3])
      assert.ok(result.every((i) => i.amount >= 0 && Number.isSafeInteger(i.amount)))
    }
    assert.deepEqual(amounts(shares), original)
    assert.deepEqual(rebalance(shares, "3", 3), shares)
  }
  assert.deepEqual(amounts(rebalance(make([100, 0, 0]), "0", 51)), [51, 25, 24])
  assert.deepEqual(amounts(rebalance(make([9]), "0", 0)), [9])
  assert.throws(() => rebalance(make([1, -1]), "0", 1), RangeError)
})
test("comparison layers are inert and allocation locks are named", () => {
  const html = renderToStaticMarkup(
    createElement(ProofCompare, { label: "Ink", before: "First", after: "Next", defaultValue: 120 }),
  )
  assert.match(html, /aria-valuetext="Before 100%, After 0%"/)
  assert.match(html, /inert=""/)
  const allocation = renderToStaticMarkup(
    createElement(Allocation, {
      label: "Copies",
      defaultValue: [{ id: "a", label: "Blue", amount: 12, locked: true }],
    }),
  )
  assert.match(allocation, /aria-label="Lock Blue"/)
  assert.match(allocation, /aria-pressed="true"/)
})
test("fields retain explicit control IDs and combine external descriptions with hints", () => {
  const html = renderToStaticMarkup(
    createElement(
      Field,
      { label: "Paper", hint: "Choose stock" },
      createElement(Input, { id: "paper", "aria-describedby": "note" }),
    ),
  )
  assert.match(html, /for="paper"/)
  const note = html.match(/aria-describedby="note ([^"]+)"/)?.[1]
  assert.ok(note && html.includes(`id="${note}"`))
})
