// Build: node tools/build.mjs  (needs esbuild: npm i -D esbuild)
// Writes a deployable site into public/.
import { build, transform } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// charts first: the app renders on load and calls FallCharts while doing so
const jsSrc = ["src/charts.js", "src/app.js", "src/motion.js", "src/shader.js"].map((f) => readFileSync(join(root, f), "utf8")).join("\n;");
const js = (await transform(jsSrc, { minify: true, target: "es2020", legalComments: "none" })).code;
const css = (await transform(readFileSync(join(root, "src/styles.css"), "utf8"), { loader: "css", minify: true })).code;
const jsName = `app.${hash(js)}.js`, cssName = `app.${hash(css)}.css`;
writeFileSync(join(out, jsName), js);
writeFileSync(join(out, cssName), css);
writeFileSync(join(out, "index.html"),
  readFileSync(join(root, "src/index.html"), "utf8").replace("__JS__", jsName).replace("__CSS__", cssName));

for (const f of ["favicon.svg", "sync.js", "firebase-config.json", "pedro-fall.webp", "outfit.woff2", "outfit-pt.woff2",
  "wall-light.webp", "wall-light-m.webp", "wall-dark.webp", "wall-dark-m.webp"])
  copyFileSync(join(root, f), join(out, f));
console.log("built", jsName, (js.length / 1024).toFixed(0) + " KB", cssName, (css.length / 1024).toFixed(0) + " KB");
