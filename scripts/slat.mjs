#!/usr/bin/env node
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, relative, resolve, sep } from "node:path"
import { parseArgs } from "node:util"

const read = (name) => JSON.parse(readFileSync(new URL(`../registry/${name}.json`, import.meta.url), "utf8"))
const catalog = read("registry")
const index = new Map(catalog.items.map((item) => [item.name, item]))
const help = `Slat ${catalog.version}
  slat-ui init                      Copy core and CSS
  slat-ui list                      Browse local entries
  slat-ui search <words>            Find a component or pattern
  slat-ui add <name> [names...]     Copy sources and their dependencies
  slat-ui add --all                 Copy all modules and the barrel export

Options: --dir <folder> (default components/slat), --dry-run`

function collect(names) {
  const seen = new Set()
  const files = new Map()
  function visit(name) {
    if (seen.has(name)) return
    const item = index.get(name)
    if (!item) throw Error(`Unknown Slat entry "${name}". Run slat-ui list.`)
    seen.add(name)
    for (const dep of item.requires) visit(dep)
    if (!item.files.length) return
    const { sources } = read(name)
    for (const file of item.files) {
      if (!/^[a-z0-9-]+\.(tsx?|css)$/.test(file) || typeof sources[file] !== "string" || files.has(file))
        throw Error("Invalid Slat file " + file)
      files.set(file, sources[file])
    }
  }
  for (const name of names) visit(name)
  return files
}

function install(names, dir, dry) {
  const target = resolve(dir)
  const rel = relative(process.cwd(), target)
  if (!rel || rel.split(sep)[0] === "..") throw Error("Choose a folder inside the current project.")
  let parent = process.cwd()
  for (const part of rel.split(sep)) {
    parent = join(parent, part)
    const stat = lstatSync(parent, { throwIfNoEntry: false })
    if (stat && !stat.isDirectory()) throw Error("Expected a regular directory at " + parent)
  }
  const pending = new Map()
  const conflicts = []
  for (const [file, content] of collect(names)) {
    const path = join(target, file)
    const stat = lstatSync(path, { throwIfNoEntry: false })
    if (!stat) pending.set(path, content)
    else if (!stat.isFile() || readFileSync(path, "utf8") !== content) conflicts.push(file)
  }
  if (conflicts.length)
    throw Error(
      "Local changes detected in " +
        conflicts.join(", ") +
        ". No files written. Use --dir to compare in a separate folder.",
    )
  if (!pending.size) return console.log("Slat is up to date.")
  if (!dry) mkdirSync(target, { recursive: true })
  for (const [path, content] of pending) {
    if (!dry) writeFileSync(path, content, { flag: "wx" })
    console.log((dry ? "Would add " : "Added ") + relative(process.cwd(), path))
  }
}

function main() {
  if (catalog.format !== "slat/v1") throw Error("Unsupported Slat catalog.")
  const {
    positionals: [command, ...args],
    values,
  } = parseArgs({
    allowPositionals: true,
    options: {
      all: { type: "boolean" },
      dir: { type: "string", default: "components/slat" },
      "dry-run": { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  })
  if (values.version) return console.log(catalog.version)
  if (values.help || !command || command === "help") return console.log(help)
  if (command === "list" || command === "search") {
    const words = args.join(" ").toLowerCase().split(/\s+/)
    if (command === "search" && !args.length) throw Error("Enter a search term.")
    const matches = catalog.items.filter((i) =>
      words.every((w) => [i.name, i.title, i.description, i.kind].join(" ").toLowerCase().includes(w)),
    )
    if (!matches.length) return console.log("No matching Slat entries.")
    for (const item of matches) console.log(item.name.padEnd(30) + (item.description || item.title))
    return
  }
  if (command === "init" && !args.length && !values.all)
    return install(["core"], values.dir, values["dry-run"])
  if (command !== "add" || (!args.length && !values.all)) throw Error(help)
  install(values.all ? ["all", ...args] : args, values.dir, values["dry-run"])
}
try {
  main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
