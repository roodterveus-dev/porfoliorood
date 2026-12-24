// Build-time prerender: renders the portfolio to static HTML inside
// dist/index.html so visitors and crawlers get real content before any JS
// runs. The live Firestore content is fetched (public read) and inlined so the
// browser's first render matches the HTML and React hydrates it cleanly.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const FIRESTORE_URL =
  "https://firestore.googleapis.com/v1/projects/roodkenleyportfolio/databases/(default)/documents/content/site";

// Firestore REST returns typed values ({ stringValue: "…" }); flatten them.
function fromFirestore(value) {
  if (!value || typeof value !== "object") return value;
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("arrayValue" in value) return (value.arrayValue.values ?? []).map(fromFirestore);
  if ("mapValue" in value) {
    const fields = value.mapValue.fields ?? {};
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, fromFirestore(v)]));
  }
  return null;
}

async function fetchContent() {
  try {
    const res = await fetch(FIRESTORE_URL, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const doc = await res.json();
    return fromFirestore({ mapValue: { fields: doc.fields ?? {} } });
  } catch (error) {
    console.warn(`[prerender] Firestore unavailable (${error.message}); using bundled defaults.`);
    return null;
  }
}

// Safe to embed in a <script>: no "</script>" or HTML comment openers.
const serialize = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

const content = await fetchContent();
const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render(content);

let html = await readFile(distIndex, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("[prerender] #root placeholder not found");
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
if (content) {
  html = html.replace(
    "</head>",
    `<script>window.__PORTFOLIO_CONTENT__=${serialize(content)}</script>\n</head>`
  );
}
await writeFile(distIndex, html);
await rm(ssrDir, { recursive: true, force: true });
console.log(`[prerender] dist/index.html: ${(appHtml.length / 1024).toFixed(1)} KB of HTML (${content ? "Firestore" : "defaults"} content)`);
