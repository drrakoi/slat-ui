import { readFileSync, writeFileSync } from "node:fs"

const css = ["foundation", "controls", "navigation", "content", "primitives", "arrange", "foresee", "paper"]
  .map((name) => readFileSync(`src/styles/${name}.css`, "utf8"))
  .join("\n")
if (process.argv.includes("--check")) {
  if (css !== readFileSync("src/slat.css", "utf8")) throw Error("Run npm run styles to update slat.css")
} else writeFileSync("src/slat.css", css)
