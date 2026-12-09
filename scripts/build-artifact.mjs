// Builds artifact/index.html: the whole site as ONE self-contained HTML file
// (styles and script inlined), for publishing as a Claude artifact.
// Run with: npm run build:artifact
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "artifact");
mkdirSync(out, { recursive: true });

// 1. Styles: the same globals.css, run through Tailwind like the real build.
const cssFile = resolve(out, ".styles.css");
execFileSync(
  resolve(root, "node_modules/.bin/tailwindcss"),
  ["-i", "src/app/globals.css", "-o", cssFile, "--minify"],
  { cwd: root, stdio: "pipe" },
);
const css = readFileSync(cssFile, "utf8");

// 2. Script: the React app, with next/link swapped for hash links.
const bundle = await build({
  entryPoints: [resolve(root, "artifact/main.tsx")],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  alias: {
    "next/link": resolve(root, "artifact/link-shim.tsx"),
    "@": resolve(root, "src"),
  },
  logLevel: "error",
});
const js = bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fullstrength: learn AI tools the easy way</title>
<meta name="description" content="Pick what you want to do. See which Claude or Gemini tool to use, and try it step by step.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap">
<style>${css}
body{--font-display:"Syne";--font-body:"DM Sans";-webkit-font-smoothing:antialiased}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`;
writeFileSync(resolve(out, "index.html"), html);
console.log(`artifact/index.html written (${(html.length / 1024).toFixed(0)} KB)`);
