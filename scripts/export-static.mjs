import assert from "node:assert/strict";
import { cp, mkdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distClientDir = path.join(rootDir, "dist", "client");
const workerEntry = path.join(rootDir, "dist", "server", "index.js");
const outDir = path.join(rootDir, "out");

const EXCLUDED_FILES = new Set([
  ".assetsignore",
  ".vite",
  "_headers",
  "vinext-prerender-manifest.json",
]);

const { default: worker } = await import(pathToFileURL(workerEntry).href);

const response = await worker.fetch(
  new Request("https://m7mdd77.github.io/", {
    headers: { accept: "text/html" },
  }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);

assert.equal(response.status, 200, `Expected 200 HTML response, got ${response.status}`);
const html = await response.text();
assert.match(html, /<!DOCTYPE html>/i, "Rendered output must be an HTML document");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

await cp(distClientDir, outDir, {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(distClientDir, src);
    if (!rel) return true;
    const top = rel.split(path.sep)[0];
    return !EXCLUDED_FILES.has(top);
  },
});

await writeFile(path.join(outDir, "index.html"), html, "utf8");
await writeFile(path.join(outDir, "404.html"), html, "utf8");
await writeFile(path.join(outDir, ".nojekyll"), "", "utf8");

// Verify every referenced /_next/static asset exists in out/
const assetRefs = [...html.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)].map(
  (m) => m[1],
);
assert.ok(assetRefs.length > 0, "Expected at least one /_next/static asset in rendered HTML");

for (const ref of new Set(assetRefs)) {
  const fullPath = path.join(outDir, ref.replace(/^\//, ""));
  await stat(fullPath);
}

console.log(`Static export ready in out/ (${new Set(assetRefs).size} verified assets + .nojekyll).`);
