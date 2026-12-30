import { build } from "esbuild"
import { cpSync, copyFileSync, mkdirSync, readFileSync } from "node:fs"
mkdirSync("dist-demo", { recursive: true })
await build({
  entryPoints: ["demo/app.tsx"],
  bundle: true,
  minify: true,
  outfile: "dist-demo/app.js",
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    WASM: JSON.stringify(readFileSync("rust/engine.wasm").toString("base64")),
  },
  logLevel: "warning",
})
copyFileSync("demo/index.html", "dist-demo/index.html")
copyFileSync("src/slat.css", "dist-demo/slat.css")
cpSync("demo/fonts", "dist-demo/fonts", { recursive: true })
