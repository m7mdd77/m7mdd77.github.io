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
  assert.match(html, /<title>Mohammed — Builder, Security Researcher, AI Practitioner<\/title>/i);
  assert.match(html, /I build the/);
  assert.match(html, /Then test the rest/);
  assert.match(html, /marketplace built around local sellers/i);
  assert.match(html, /Escrow for deals that start in DMs/);
  assert.match(html, /JavaScript reference client for Technocore/);
  assert.match(html, /1,140/);
  assert.match(html, /https:\/\/github\.com\/m7mdd77/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/i);
});

test("renders accessible navigation and project destinations", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /href="#work">Skip to selected work/);
  assert.match(html, /<nav aria-label="Main navigation">/);
  assert.match(html, /href="https:\/\/afya-market\.vercel\.app\/"/);
  assert.match(html, /href="https:\/\/daman-nine\.vercel\.app\/"/);
  assert.match(html, /href="https:\/\/github\.com\/m7mdd77\/flop-technocore-agent"/);
  assert.match(html, /rel="noreferrer"/);
});
