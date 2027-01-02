import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { test } from "node:test"
import { build } from "esbuild"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { slug } from "./examples.mjs"
import { reference } from "./reference.mjs"

const cli = (cwd, ...args) =>
  execFileSync(process.execPath, [resolve("scripts/slat.mjs"), ...args], {
    cwd,
    encoding: "utf8",
    stdio: "pipe",
  })

const docs = reference()
const dir = mkdtempSync(join(tmpdir(), "slat-examples-"))
try {
  const examples = { ...docs.examples, ...docs.patterns }
  // Compile against an actual CLI installation, including the copied patterns.
  cli(dir, "add", "--all", ...Object.keys(docs.patterns).map((name) => "pattern-" + slug(name)))
  for (const [name, code] of Object.entries(examples)) writeFileSync(join(dir, name + ".tsx"), code)
  const config = join(dir, "tsconfig.json")
  writeFileSync(
    config,
    JSON.stringify({
      extends: resolve("tsconfig.json"),
      compilerOptions: {
        typeRoots: [resolve("node_modules/@types")],
        paths: {
          "@/components/slat/*": [join(dir, "components/slat/*")],
          react: [resolve("node_modules/@types/react")],
          "react/*": [resolve("node_modules/@types/react/*")],
        },
      },
      include: ["*.tsx", "components/slat"],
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
  Alert,
  AlertDialog,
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
  Arrange,
  Board,
  Tree,
  Estimate,
  Tradeoff,
  Gist,
  Rewind,
  Badge,
  carry,
  adjustGuess,
  triple,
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
test("alerts expose their actions and confirmation text to assistive technology", () => {
  const warning = renderToStaticMarkup(
    createElement(Alert, { title: "Offline", tone: "warn", action: createElement("button", null, "Retry") }),
  )
  assert.match(warning, /role="alert"/)
  assert.match(warning, /<button>Retry<\/button>/)
  const dialog = renderToStaticMarkup(
    createElement(AlertDialog, {
      label: "Delete",
      question: "Delete this file?",
      description: "This is permanent.",
      review: createElement("span", null, "Review selection"),
      confirmDisabled: true,
      confirm: "Delete file",
      onConfirm() {},
    }),
  )
  const title = dialog.match(/aria-labelledby="([^"]+)"/)?.[1]
  const note = dialog.match(/aria-describedby="([^"]+)"/)?.[1]
  assert.ok(title && dialog.includes(`<h2 id="${title}">Delete this file?</h2>`))
  assert.ok(note && dialog.includes(`id="${note}"`))
  assert.match(dialog, /class="sl-decision-review">.*Review selection/)
  assert.match(dialog, /disabled=""[^>]*>Delete file/)
  assert.match(dialog, /<footer[^>]*>.*Cancel.*Delete file.*<\/footer>/)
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
test("input counters describe the budget and keep password lengths private", () => {
  const props = { defaultValue: "Linden Press", maxLength: 30 }
  const render = (extra) => renderToStaticMarkup(createElement(Input, { ...props, ...extra }))
  assert.match(render({}), /12 \/ 30/)
  assert.match(render({ maxLength: 15 }), /3 characters remaining/)
  assert.doesNotMatch(render({ type: "password" }), /12 \/ 30|characters remaining/)
  assert.doesNotMatch(render({ disabled: true }), /class="sl-clear"/)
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

test("Slat CLI resolves dependencies, previews changes and protects local edits", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "slat-cli-"))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const target = join(cwd, "components/slat")
  assert.match(cli(cwd, "search", "select"), /^select\s/m)
  assert.match(cli(cwd, "add", "select", "--dry-run"), /choice\.tsx/)
  assert.throws(() => cli(cwd, "add", "select", "unknown-component"), /Unknown Slat entry/)
  assert.throws(() => cli(cwd, "init", "--dir", "../outside"), /inside the current project/)
  assert.equal(existsSync(target), false)
  cli(cwd, "init")
  cli(cwd, "add", "select")
  for (const file of [
    "choice.tsx",
    "core.ts",
    "slat.css",
    "text.tsx",
    "motion.tsx",
    "join.tsx",
    "shape.ts",
    "icons.tsx",
  ]) {
    assert.deepEqual(readFileSync(join(target, file)), readFileSync(join("src", file)))
  }
  assert.match(cli(cwd, "add", "select"), /up to date/)
  const edited = join(target, "choice.tsx")
  writeFileSync(edited, "// custom")
  assert.throws(() => cli(cwd, "add", "data-table"), /Local changes detected/)
  assert.equal(readFileSync(edited, "utf8"), "// custom")
  assert.equal(existsSync(join(target, "table.tsx")), false)
  cli(cwd, "add", "data-table", "--dir", "compare")
  assert.ok(existsSync(join(cwd, "compare/table.tsx")))
})

test("carrying keeps every item exactly once and clamps the landing place", () => {
  const lists = [["a", "b", "c"], ["d"], []]
  assert.deepEqual(carry(lists, "a", 0, 2), [["b", "c", "a"], ["d"], []])
  assert.deepEqual(carry(lists, "b", 1, 99), [["a", "c"], ["d", "b"], []])
  assert.deepEqual(carry(lists, "d", 2, -4), [["a", "b", "c"], [], ["d"]])
  assert.deepEqual(lists, [["a", "b", "c"], ["d"], []])
})
test("estimates stay ordered and in range, and moving the guess carries its spread", () => {
  const g = { low: 6, likely: 10, high: 19 }
  assert.deepEqual(adjustGuess(g, "likely", 12, 0, 30), { low: 8, likely: 12, high: 21 })
  assert.deepEqual(adjustGuess(g, "low", 15, 0, 30), { low: 10, likely: 10, high: 19 })
  assert.deepEqual(adjustGuess(g, "high", 4, 0, 30), { low: 6, likely: 10, high: 10 })
  for (const part of ["low", "likely", "high"])
    for (const to of [-50, 0, 7, 30, 99]) {
      const n = adjustGuess(g, part, to, 0, 30)
      assert.ok(0 <= n.low && n.low <= n.likely && n.likely <= n.high && n.high <= 30, part + to)
    }
})
test("tradeoffs are whole numbers that always total 100", () => {
  for (const t of [
    [1, 1, 1],
    [0, 0, 0],
    [5, 0, 0],
    [33.3, 33.3, 33.4],
    [-4, 2, 7],
    [1, 2, 997],
  ]) {
    const out = triple(...t)
    assert.equal(out[0] + out[1] + out[2], 100, t.join())
    assert.ok(
      out.every((n) => Number.isInteger(n) && n >= 0),
      t.join(),
    )
  }
})
test("new components render named, keyboard-reachable markup", () => {
  const html = (c, props) => renderToStaticMarkup(createElement(c, props))
  const items = [
    { id: "a", label: "Cover" },
    { id: "b", label: "Inside" },
  ]
  const list = html(Arrange, { label: "Order", items })
  assert.match(list, /aria-label="Order"/)
  assert.match(list, /aria-label="Move Cover"/)
  const board = html(Board, {
    label: "Jobs",
    columns: [{ id: "x", label: "To print", color: "purple", items: ["a"] }],
    onColumnsChange() {},
    name: () => "Poster",
    card: () => "Poster",
  })
  assert.match(board, /role="button"[^>]*aria-label="Poster"/)
  const tree = html(Tree, {
    label: "Pages",
    items: [{ ...items[0], children: [items[1]] }],
  })
  assert.match(tree, /role="tree"/)
  assert.match(tree, /aria-expanded="false"/)
  assert.equal(tree.match(/tabindex="0"/g).length, 1)
  assert.equal(
    html(Estimate, { label: "Days", defaultValue: { low: 1, likely: 2, high: 3 } }).match(
      /role="slider"|type="range"/g,
    ).length,
    3,
  )
  const tradeoff = html(Tradeoff, { label: "Focus", names: ["A", "B", "C"] })
  assert.equal(tradeoff.match(/type="range"/g).length, 3)
  for (const name of ["A", "B", "C"]) assert.match(tradeoff, new RegExp(`<input[^>]*aria-label="${name}"`))
  assert.match(html(Gist, { label: "Report", depths: [{ label: "Line", text: "Short." }] }), /Short\./)
  const moment = { id: "1", value: "Night", when: "Monday" }
  assert.match(html(Rewind, { label: "Title", moments: [moment], children: (v) => v }), /Night/)
  assert.match(html(Badge, { color: "purple", children: "New" }), /data-color="purple"/)
})
test("the Rust build and JavaScript draw the same outline at every corner softness", async () => {
  const result = await build({
    stdin: {
      contents: 'export * from "./src/core"; export * from "./src/shape"',
      resolveDir: process.cwd(),
      loader: "ts",
    },
    platform: "node",
    format: "cjs",
    packages: "external",
    bundle: true,
    write: false,
  })
  const module = { exports: {} }
  new Function("module", "exports", "require", result.outputFiles[0].text)(
    module,
    module.exports,
    createRequire(import.meta.url),
  )
  const { outline, setSoftness, loadRustEngine, engineName } = module.exports
  const shapes = [
    { x: 0, y: 0, w: 90, h: 36, r: 8, k: 30 },
    { x: 96, y: 4, w: 120, h: 60, r: 12, k: 30 },
  ]
  const draw = () =>
    [0, 0.42, 1].map((soft) => {
      setSoftness(soft)
      return outline(shapes)
    })
  setSoftness(0)
  const round = outline([shapes[0]])
  assert.equal(round.match(/A/g)?.length, 4)
  assert.ok(round.endsWith("Z"))
  assert.equal(round, outline([shapes[0]], true))
  const js = draw()
  assert.equal(new Set(js).size, 3)
  await loadRustEngine(readFileSync("rust/engine.wasm"))
  assert.equal(engineName(), "rust")
  const numbers = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number)
  draw().forEach((d, i) => {
    const a = numbers(js[i]),
      b = numbers(d)
    assert.equal(a.length, b.length)
    a.forEach((n, j) => assert.ok(Math.abs(n - b[j]) < 0.1, `${n} ${b[j]}`))
  })
})

test("Button drops unrelated icons when bundled through the public entry point", async () => {
  const result = await build({
    stdin: { contents: 'export { Button } from "./src/index"', resolveDir: process.cwd() },
    bundle: true,
    write: false,
    format: "esm",
    jsx: "automatic",
    external: ["react", "react-dom"],
    minify: true,
    metafile: true,
  })
  const icons = Object.values(result.metafile.outputs)[0].inputs["src/icons.tsx"]
  assert.ok(icons.bytesInOutput < 1000, `Button retained ${icons.bytesInOutput} bytes of icons`)
})
