import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createServer } from "vite";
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

const studioHero = readFileSync("src/StudioHero.tsx", "utf8");
const styles = readFileSync("src/styles.css", "utf8");
assert.match(pages, /<h2 className=\{"project-group-title"\}>/);
assert.match(pages, /<h2 className=\{"project-group-title"\}>\s*\{"Concept projects\. Creative possibilities\."\}/);
assert.match(pages, /<h2 className=\{"project-group-title"\}>\s*\{"Real projects\. Real business needs\."\}/);
assert.match(studioHero, /<p className="v5-demo-title">\{d\.title\}<\/p>/);
assert.doesNotMatch(studioHero, /<h3>\{d\.title\}<\/h3>/);
assert.match(styles, /\.project-group-title\s*\{\s*font-size:\s*clamp\(21px,\s*2\.1vw,\s*29px\);/);
assert.match(styles, /\.v5-demo \.v5-demo-title\s*\{/);
console.log("PASS: approved projects and homepage heading semantics.");

const vite = await createServer({
  configFile: "vite.config.ts",
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});
try {
  const {
    canonicalUrlForRoute,
    serializeStructuredData,
    structuredDataForRoute,
  } = await vite.ssrLoadModule("/src/Pages.tsx");
  const organizationId = "https://solvixy.site/#organization";
  const homepage = structuredDataForRoute("/");
  assert.ok(homepage && "@graph" in homepage);
  assert.equal(homepage["@context"], "https://schema.org");
  assert.deepEqual(
    homepage["@graph"].map(({ "@type": type }) => type),
    ["Organization", "WebSite"],
  );
  const [organization, website] = homepage["@graph"];
  assert.deepEqual(organization, {
    "@type": "Organization",
    "@id": organizationId,
    name: "Solvixy",
    url: "https://solvixy.site/",
    description: "Multidisciplinary engineering, built around the needs of your business.",
    logo: "https://solvixy.site/logo-light.png",
    email: "solvixy.site@gmail.com",
    knowsAbout: [
      "Web Development",
      "Data Analytics & Business Intelligence",
      "AI & Intelligent Automation",
    ],
  });
  assert.equal(website["@type"], "WebSite");
  assert.equal(website["@id"], "https://solvixy.site/#website");
  assert.equal(website.publisher["@id"], organizationId);
  assert.equal(
    website.description,
    "Web experiences that engage. Data that informs. AI that makes work simpler. We engineer digital solutions around your business.",
  );
  assert.ok(!("sameAs" in organization));

  const expectedServices = [
    {
      route: "/services/web-development",
      name: "Web Development",
      description:
        "From corporate websites to complete business platforms, we build responsive experiences around your users and objectives.",
    },
    {
      route: "/services/data-analytics",
      name: "Data Analytics & Business Intelligence",
      description:
        "Understand what is happening in your business with clear, reliable reporting and actionable analysis.",
    },
    {
      route: "/services/ai-automation",
      name: "AI & Intelligent Automation",
      description:
        "Build purposeful AI features and automations that save time and support everyday operations.",
    },
  ];
  for (const { route, name, description } of expectedServices) {
    const service = structuredDataForRoute(route);
    assert.ok(service && "@type" in service && service["@type"] === "Service");
    const url = canonicalUrlForRoute(route);
    assert.deepEqual(service, {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      description,
      url,
      provider: { "@id": organizationId },
    });
  }
  for (const route of routes.filter(
    (route) =>
      route !== "/" &&
      !expectedServices.some((service) => service.route === route),
  )) {
    assert.equal(structuredDataForRoute(route), null, `Unexpected schema for ${route}`);
  }
  assert.equal(structuredDataForRoute("/__unknown__"), null);
  assert.equal(structuredDataForRoute("/__not-found__"), null);

  const maliciousData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://solvixy.site/test#service",
    name: "</script><script>alert(1)</script>",
    description: "Serialization test",
    url: "https://solvixy.site/test",
    provider: { "@id": organizationId },
  };
  const serialized = serializeStructuredData(maliciousData);
  assert.doesNotMatch(serialized, /<\/script/i);
  assert.deepEqual(JSON.parse(serialized), maliciousData);
  console.log("PASS: route-specific structured data, IDs, provider links, exclusions, and safe serialization.");
} finally {
  await vite.close();
}
