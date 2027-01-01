import { execFileSync } from "node:child_process"
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { examples } from "./examples.mjs"

export function reference() {
  const dir = mkdtempSync(join(tmpdir(), "slat-types-"))
  const api = {}
  try {
    execFileSync(
      process.execPath,
      [
        "node_modules/typescript/bin/tsc",
        "-p",
        ".",
        "--noEmit",
        "false",
        "--declaration",
        "--emitDeclarationOnly",
        "--outDir",
        dir,
      ],
      { stdio: "inherit" },
    )
    for (const file of readdirSync(join(dir, "src"))) {
      const text = readFileSync(join(dir, "src", file), "utf8")
      const entries = new Map()
      for (const match of text.matchAll(
        /^(export )?(?:declare )?(?:type|const|function|interface) (\w+)\b/gm,
      )) {
        // A declaration ends on an unindented line or on its first line.
        const start = match.index
        const raw = text.slice(start).split(/\n(?=[^\s}])/)[0]
        entries.set(match[2], raw)
      }
      for (const [name, entry] of entries) {
        if (!entry.startsWith("export declare")) continue
        const used = new Set([name])
        for (const key of used)
          for (const word of entries.get(key).match(/\b\w+\b/g) ?? [])
            if (entries.has(word) && !entries.get(word).startsWith("declare ")) used.add(word)
        api[name] = [...used]
          .map((k) => entries.get(k))
          .join("\n\n")
          .replaceAll('import("react").JSX.Element', "React.JSX.Element")
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
  return { api, examples: examples("examples"), patterns: examples("patterns") }
}
