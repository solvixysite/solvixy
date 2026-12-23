import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
const pages = readFileSync("src/Pages.tsx", "utf8");
const app = readFileSync("src/App.tsx", "utf8");
const interactive = readFileSync("src/Interactive.tsx", "utf8");
const data = readFileSync("src/data.ts", "utf8");
const all = pages + app + interactive + data;
const routes = [...pages.matchAll(/"(\/[^"\n]*)"\s*:\s*\(\)\s*=>/g)].map(
  (m) => m[1],
);
assert.equal(routes.length, 12);
assert.equal(new Set(routes).size, 12);
for (const m of pages.matchAll(/href=\{"#(\/[^"\n]*)"\}/g))
  assert.ok(routes.includes(m[1]), `Broken route: ${m[1]}`);
assert.doesNotMatch(
  all,
  /The people behind the technology|Omar El-Sayed|#\/team|svx-demo-card/,
);
for (const slug of ["web-development", "data-analytics", "ai-automation"])
  assert.ok(routes.includes("/services/" + slug));
const servicesMatch = data.match(
  /export const services\s*=\s*(\[[\s\S]*?\n\]);/,
);

assert.ok(servicesMatch, "Services data declaration not found");

const serviceData = runInNewContext(servicesMatch[1]);

assert.equal(serviceData.length, 3);

for (const service of serviceData) {
  assert.equal(service.examples.length, 6);
}
assert.equal(serviceData.length, 3);
for (const s of serviceData) assert.equal(s.examples.length, 6);
for (const site of [
  "facebook.com",
  "instagram.com",
  "tiktok.com",
  "linkedin.com",
])
  assert.ok(pages.includes(site));
for (const asset of ["logo-light.png", "logo-dark.png", "brandmark.png"])
  assert.ok(existsSync("public/" + asset));
assert.match(interactive, /from ["']framer-motion["']/);
assert.match(app, /AnimatePresence/);
assert.doesNotMatch(all, /cdn\.jsdelivr\.net|\/api\/contact/);
console.log(
  "PASS: 12 routes, internal route links, 3 service groups, 18 use cases, four social channels, brand assets, team removal, local-only form and Framer Motion imports.",
);
