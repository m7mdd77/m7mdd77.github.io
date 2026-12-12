import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders Mohammed's portfolio and metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Mohammed Saleh — Cybersecurity Student (?:&amp;|&) Builder<\/title>/i);
  assert.match(html, /Cybersecurity student at Bahrain Polytechnic/);
  assert.match(html, /Liquidity tools/);
  assert.match(html, /<h3>LP Dashboard<\/h3>/);
  assert.match(html, /href="https:\/\/github\.com\/m7mdd77#selected-work"/);
  assert.doesNotMatch(html, /security-library|security reference library/i);
  assert.match(html, /UT Austin InfoSec/);
  assert.match(html, /https:\/\/github\.com\/m7mdd77/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/i);
});

test("renders accessible navigation and project destinations", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /href="#work">Skip to selected work/);
  assert.match(html, /<nav\b[^>]*\baria-label="Main navigation"[^>]*>/);
  for (const id of ["work", "about", "contact"]) {
    assert.match(html, new RegExp('href="#' + id + '"'));
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.doesNotMatch(html, /afya-market|productive-families-marketplace|\bdaman\b/i);
  assert.match(html, /rel="noreferrer"/);
});
