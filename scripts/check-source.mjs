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
assert.equal(routes.length, 15);
assert.equal(new Set(routes).size, 15);
assert.ok(routes.includes("/projects/wedding-invitation"));
assert.ok(routes.includes("/projects/employees-dashboard"));
assert.ok(routes.includes("/projects/financial-dashboard"));
assert.match(pages, /CONCEPT PROJECT/);
for (const m of pages.matchAll(/href=\{"#(\/[^"\n]*)"\}/g))
  assert.ok(routes.includes(m[1]), `Broken route: ${m[1]}`);
assert.doesNotMatch(
  all,
  /The people behind the technology|Omar El-Sayed|#\/team/,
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
  "PASS: 15 routes, internal route links, 3 service groups, 18 use cases, four social channels, brand assets, team removal, local-only form and Framer Motion imports.",
);

const studioHeroSrc = readFileSync("src/StudioHero.tsx", "utf8");
const pagesSrc = readFileSync("src/Pages.tsx", "utf8");
const seasonOffersSrc = readFileSync("src/SeasonOffers.tsx", "utf8");

if (!/useWinterTheme/.test(studioHeroSrc) || !/winter\s*&&\s*<ChristmasDecorations/.test(studioHeroSrc)) {
  throw new Error("ChristmasDecorations must use the prerender-safe winter context in src/StudioHero.tsx");
}
if (!/winter\s*&&\s*<SeasonOffers/.test(pagesSrc)) {
  throw new Error("SeasonOffers must be gated by isWinterThemeActive() in src/Pages.tsx");
}
if (/\d\s*%/.test(seasonOffersSrc) || /\b\d+\s*off\b|\boff\s+\d+\b/i.test(seasonOffersSrc)) {
  throw new Error("SeasonOffers copy must not contain percentage or numeric discount claims");
}
console.log("PASS: seasonal winter gate and SeasonOffers copy checks.");

const noBrandAbbr = new RegExp("s" + "vx", "i");
for (const file of ["src/App.tsx", "src/Pages.tsx", "src/Interactive.tsx", "src/StudioHero.tsx", "src/styles.css", "scripts/check-source.mjs", "README.md"]) {
  const txt = readFileSync(file, "utf8");
  if (noBrandAbbr.test(txt)) {
    throw new Error(`Forbidden abbreviation found in ${file}`);
  }
}
console.log("PASS: no forbidden abbreviation in source, scripts, or README.");

const appSrc = readFileSync("src/App.tsx", "utf8");
if (!/isWinterThemeActive\(\)/.test(appSrc) || !/solvixy-winter/.test(appSrc)) {
  throw new Error("src/App.tsx must apply solvixy-winter site-wide gated by isWinterThemeActive()");
}
if (/[\$€£]|\b(price|discount|free)\b/i.test(seasonOffersSrc)) {
  throw new Error("SeasonOffers copy must not contain price or discount words");
}
console.log("PASS: site-wide winter wrapper and SeasonOffers price-word checks.");

const winterIconsSrc = readFileSync("src/WinterIcons.tsx", "utf8");
const svgCount = (winterIconsSrc.match(/<svg\b/g) || []).length;
const ariaHiddenCount = (winterIconsSrc.match(/aria-hidden="true"/g) || []).length;
if (svgCount === 0 || svgCount !== ariaHiddenCount) {
  throw new Error(`Every SVG in src/WinterIcons.tsx must have aria-hidden="true" (${ariaHiddenCount}/${svgCount})`);
}

const emojiRe = /[\u{1F300}-\u{1FAFF}]/u;
for (const file of ["src/App.tsx", "src/Pages.tsx", "src/StudioHero.tsx", "src/SeasonOffers.tsx", "src/WinterIcons.tsx", "src/WinterGarland.tsx", "src/ChristmasDecorations.tsx"]) {
  if (emojiRe.test(readFileSync(file, "utf8"))) {
    throw new Error(`Emoji character found in ${file}`);
  }
}
console.log("PASS: WinterIcons aria-hidden and no-emoji checks.");

const engineSrc = readFileSync("src/winterEngine.ts", "utf8");
if (!/isWinterThemeActive\(\)/.test(engineSrc)) {
  throw new Error("src/winterEngine.ts must gate listeners and rAF behind isWinterThemeActive()");
}
console.log("PASS: winterEngine.ts winter-gate check.");

const cssSrc = readFileSync("src/styles.css", "utf8");
const winterBlock = cssSrc.slice(cssSrc.indexOf("/* Winter / Christmas"));
if (/mix-blend-mode\s*:\s*(screen|lighten|plus-lighter)/i.test(winterBlock)) {
  throw new Error("Do not use additive mix-blend-mode inside .solvixy-winter rules");
}
if (!/\[data-theme="light"\]\s+\.solvixy-winter/.test(winterBlock)) {
  throw new Error("Both on-dark and on-light winter token sets must exist in src/styles.css");
}
console.log("PASS: winter token sets and no-additive-blend checks.");
