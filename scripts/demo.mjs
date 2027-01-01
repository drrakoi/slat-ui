import { copyFileSync, cpSync, mkdirSync, readFileSync } from "node:fs"
import { build } from "esbuild"
import { reference } from "./reference.mjs"

mkdirSync("dist-demo", { recursive: true })
await build({
  entryPoints: ["demo/app.tsx"],
  bundle: true,
  minify: true,
  outfile: "dist-demo/app.js",
  jsx: "automatic",
  define: {
    SLAT_DOCS: JSON.stringify(reference()),
    "process.env.NODE_ENV": '"production"',
    WASM: JSON.stringify(readFileSync("rust/engine.wasm").toString("base64")),
  },
  logLevel: "warning",
})
copyFileSync("demo/index.html", "dist-demo/index.html")
copyFileSync("src/slat.css", "dist-demo/slat.css")
cpSync("demo/fonts", "dist-demo/fonts", { recursive: true })
copyFileSync("demo/system.css", "dist-demo/system.css")
copyFileSync("demo/favicon.ico", "dist-demo/favicon.ico")
