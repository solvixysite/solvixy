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

if (
  !/useWinterTheme/.test(studioHeroSrc) ||
  !/winter\s*&&\s*<ChristmasDecorations/.test(studioHeroSrc)
) {
  throw new Error(
    "ChristmasDecorations must use the prerender-safe winter context in src/StudioHero.tsx",
  );
}
if (!/winter\s*&&\s*<SeasonOffers/.test(pagesSrc)) {
  throw new Error(
    "SeasonOffers must be gated by isWinterThemeActive() in src/Pages.tsx",
  );
}
if (
  /\d\s*%/.test(seasonOffersSrc) ||
  /\b\d+\s*off\b|\boff\s+\d+\b/i.test(seasonOffersSrc)
) {
  throw new Error(
    "SeasonOffers copy must not contain percentage or numeric discount claims",
  );
}
console.log("PASS: seasonal winter gate and SeasonOffers copy checks.");

const noBrandAbbr = new RegExp("s" + "vx", "i");
for (const file of [
  "src/App.tsx",
  "src/Pages.tsx",
  "src/Interactive.tsx",
  "src/StudioHero.tsx",
  "src/styles.css",
  "scripts/check-source.mjs",
  "README.md",
]) {
  const txt = readFileSync(file, "utf8");
  if (noBrandAbbr.test(txt)) {
    throw new Error(`Forbidden abbreviation found in ${file}`);
  }
}
console.log("PASS: no forbidden abbreviation in source, scripts, or README.");

const appSrc = readFileSync("src/App.tsx", "utf8");
if (!/isWinterThemeActive\(\)/.test(appSrc) || !/solvixy-winter/.test(appSrc)) {
  throw new Error(
    "src/App.tsx must apply solvixy-winter site-wide gated by isWinterThemeActive()",
  );
}
if (/[\$€£]|\b(price|discount|free)\b/i.test(seasonOffersSrc)) {
  throw new Error("SeasonOffers copy must not contain price or discount words");
}
console.log(
  "PASS: site-wide winter wrapper and SeasonOffers price-word checks.",
);

const winterIconsSrc = readFileSync("src/WinterIcons.tsx", "utf8");
const svgCount = (winterIconsSrc.match(/<svg\b/g) || []).length;
const ariaHiddenCount = (winterIconsSrc.match(/aria-hidden="true"/g) || [])
  .length;
if (svgCount === 0 || svgCount !== ariaHiddenCount) {
  throw new Error(
    `Every SVG in src/WinterIcons.tsx must have aria-hidden="true" (${ariaHiddenCount}/${svgCount})`,
  );
}

const emojiRe = /[\u{1F300}-\u{1FAFF}]/u;
for (const file of [
  "src/App.tsx",
  "src/Pages.tsx",
  "src/StudioHero.tsx",
  "src/SeasonOffers.tsx",
  "src/WinterIcons.tsx",
  "src/WinterGarland.tsx",
  "src/ChristmasDecorations.tsx",
]) {
  if (emojiRe.test(readFileSync(file, "utf8"))) {
    throw new Error(`Emoji character found in ${file}`);
  }
}
console.log("PASS: WinterIcons aria-hidden and no-emoji checks.");

const engineSrc = readFileSync("src/winterEngine.ts", "utf8");
if (!/isWinterThemeActive\(\)/.test(engineSrc)) {
  throw new Error(
    "src/winterEngine.ts must gate listeners and rAF behind isWinterThemeActive()",
  );
}
console.log("PASS: winterEngine.ts winter-gate check.");

const cssSrc = readFileSync("src/styles.css", "utf8");
const winterBlock = cssSrc.slice(cssSrc.indexOf("/* Winter / Christmas"));
if (/mix-blend-mode\s*:\s*(screen|lighten|plus-lighter)/i.test(winterBlock)) {
  throw new Error(
    "Do not use additive mix-blend-mode inside .solvixy-winter rules",
  );
}
if (!/\[data-theme="light"\]\s+\.solvixy-winter/.test(winterBlock)) {
  throw new Error(
    "Both on-dark and on-light winter token sets must exist in src/styles.css",
  );
}
console.log("PASS: winter token sets and no-additive-blend checks.");

const studioHero = readFileSync("src/StudioHero.tsx", "utf8");
const styles = readFileSync("src/styles.css", "utf8");
assert.match(pages, /<h2 className=\{"project-group-title"\}>/);
assert.match(
  pages,
  /Concept projects\. Creative possibilities\.|"مشاريع مفاهيمية\. إمكانيات إبداعية\."/,
);
assert.match(
  pages,
  /Real projects\. Real business needs\.|مشاريع حقيقية\. احتياجات أعمال حقيقية/,
);
assert.match(studioHero, /<p className="v5-demo-title">\{d\.title\}<\/p>/);
assert.doesNotMatch(studioHero, /<h3>\{d\.title\}<\/h3>/);
assert.match(
  styles,
  /\.project-group-title\s*\{\s*font-size:\s*clamp\(21px,\s*2\.1vw,\s*29px\);/,
);
assert.match(styles, /\.v5-demo \.v5-demo-title\s*\{/);
console.log("PASS: approved projects and homepage heading semantics.");

assert.match(app, /resolveLocaleRoute\(/);
assert.match(app, /resolvedRoute\.locale === "ar" \? "ar" : "en"/);
assert.match(app, /resolvedRoute\.locale === "ar" \? "rtl" : "ltr"/);
assert.match(
  app,
  /showLanguageSwitch=\{\s*resolvedRoute\.baseRoute !== null &&\s*route !== "\/privacy" &&\s*route !== "\/terms"\s*\}/,
);
assert.match(app, /navigate\("\/ar\/",\s*\{\s*replace:\s*true\s*\}\)/);
assert.doesNotMatch(app, /window\.history\.(replaceState|pushState)/);
assert.doesNotMatch(app, /localStorage.*locale|language.*localStorage/);
console.log(
  "PASS: locale foundation uses route resolution and document lang/direction, not localStorage.",
);
assert.match(app, /العربية|English/);
assert.match(app, /Switch to English|التبديل إلى العربية/);
assert.match(pages, /lang=\{arabic \? "ar-EG" : "en"\}/);
assert.match(pages, /dir=\{arabic \? "rtl" : "ltr"\}/);
assert.match(pages, /سياسة الخصوصية/);
assert.match(pages, /شروط الخدمة/);
assert.match(pages, /localStorage\.getItem\("solvixy-privacy-language"\)/);
assert.match(
  pages,
  /localStorage\.setItem\("solvixy-privacy-language", language\)/,
);
assert.match(pages, /localStorage\.getItem\("solvixy-terms-language"\)/);
assert.match(
  pages,
  /localStorage\.setItem\("solvixy-terms-language", language\)/,
);
assert.match(pages, /onClick=\{\(\) => setLanguage\("en"\)\}/);
assert.match(pages, /onClick=\{\(\) => setLanguage\("ar"\)\}/);
assert.match(
  pages,
  /<Link to="\/privacy">\s*\{arabic \? "سياسة الخصوصية" : "Privacy Policy"\}\s*<\/Link>/,
);
assert.match(
  pages,
  /<Link to="\/terms">\s*\{arabic \? "شروط الخدمة" : "Terms of Service"\}\s*<\/Link>/,
);
const interactiveSrc = readFileSync("src/Interactive.tsx", "utf8");
assert.match(
  interactiveSrc,
  /<Link to="\/privacy">\s*\{arabic \? "معلومات الخصوصية\." : "Privacy information\."\}/,
);
console.log(
  "PASS: shared Header/Footer locale labels and Arabic shared UI are present.",
);
assert.match(
  pages,
  /ابنِ بذكاء|تجارب ويب جذابة|هندسة عبر المجال الرقمي|مشاريع مفاهيمية/,
);
assert.match(
  pages,
  /Build smarter\.|Engineering across the digital spectrum\.|Concept projects\. Creative possibilities\./,
);
assert.match(
  readFileSync("src/StudioHero.tsx", "utf8"),
  /تجربة ويب|استكشف الخدمات|عرض تفاعلي/,
);
assert.match(
  readFileSync("src/Interactive.tsx", "utf8"),
  /حالات استخدام عملية|نقطة البداية المقترحة|أسئلة قبل البدء/,
);
assert.match(
  readFileSync("src/data.ts", "utf8"),
  /arabicServices|arabicFaqs|arabicStages/,
);
console.log(
  "PASS: homepage English copy remains present and Arabic homepage copy is selected.",
);
assert.match(
  interactiveSrc,
  /export function FAQ\(\{[\s\S]*?localized = false,[\s\S]*?items,[\s\S]*?\}\s*:\s*\{/,
);
assert.match(
  interactiveSrc,
  /items \?\? \(localized && locale === "ar" \? arabicFaqs : faqs\)/,
);
assert.match(
  pages,
  /faqItems = items \? \(arabic \? items\.ar : items\.en\) : undefined/,
);
assert.match(pages, /<FAQ localized=\{localized\} items=\{faqItems\} \/>/);
assert.match(pages, /<ProjectCards localized \/>/);
assert.match(
  pages,
  /<ProjectCards showConceptIntro=\{true\}(?: localized(?:=\{localized\})?)? \/>/,
);
assert.match(interactiveSrc, /هدف المشروع:/);
assert.match(interactiveSrc, /المرحلة الحالية:/);
assert.match(interactiveSrc, /تفاصيل إضافية:/);
assert.doesNotMatch(
  readFileSync("src/data.ts", "utf8"),
  /وسننشر قائمة التقنيات المؤكدة|عند اعتمادها/,
);
const seasonalWhatsAppSrc = readFileSync("src/SeasonOffers.tsx", "utf8");
assert.match(seasonalWhatsAppSrc, /ENGLISH_WHATSAPP_URL/);
assert.match(seasonalWhatsAppSrc, /ARABIC_WHATSAPP_URL/);
assert.match(seasonalWhatsAppSrc, /encodeURIComponent/);
console.log(
  "PASS: shared content opt-in, Arabic briefs, technology FAQ accuracy, and locale-aware WhatsApp messages.",
);
assert.match(pages, /معاينة موقع أكاديمية Fluenzy Academy الإلكتروني/);
assert.match(pages, /معاينة موقع جزيرة Hallaniyat Island الإلكتروني/);
assert.match(pages, /الصفحة الرئيسية لموقع دعوة الزفاف لسارة وجيمس/);
assert.match(
  pages,
  /لوحة بيانات الموظفين وتحليلات القوى العاملة في Employees Report/,
);
assert.match(
  pages,
  /لوحة Financials Dashboard لتحليلات الإيرادات والربحية التنفيذية/,
);
assert.match(pages, /Fluenzy Academy website preview/);
assert.match(pages, /Hallaniyat Island website preview/);
assert.match(pages, /Sarah and James wedding invitation website home page/);
assert.match(pages, /Employees Report workforce analytics dashboard/);
assert.match(
  pages,
  /Financials Dashboard executive financial analytics dashboard/,
);
console.log(
  "PASS: all five homepage project card image alts have localized and preserved English text.",
);
assert.match(pages, /هندسة هدفها واضح/);
assert.match(pages, /مشاريع مكتملة/);
assert.match(pages, /مشاريع عملاء/);
assert.match(pages, /تخصصات تقنية/);
assert.match(pages, /نهج SOLVIXY/);
assert.match(pages, /خبرة متعددة التخصصات/);
assert.match(pages, /تطوير قائم على احتياجات الأعمال/);
assert.match(pages, /تعاون شامل من البداية للنهاية/);
assert.match(pages, /Engineering with purpose/);
assert.match(pages, /Completed projects/);
assert.match(pages, /THE SOLVIXY APPROACH/);
assert.match(pages, /<Section7 localized \/>/);
assert.match(pages, /<Section17 localized \/>/);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/about"\]/,
);
console.log(
  "PASS: About page Arabic content, preserved English content, and localized shared sections are present.",
);
assert.match(pages, /ابنِ الحل المناسب/);
assert.match(
  pages,
  /استكشف القدرات التي تحوّل المنتجات الرقمية والأنظمة المتصلة إلى حلول عملية/,
);
assert.match(
  pages,
  /<Section18 \/>\s*<Section4 localized \/>\s*<Section7 localized \/>\s*<Section19 localized \/>\s*<Section17 localized \/>/,
);
assert.match(pages, /Build the right solution/);
assert.match(
  pages,
  /Explore the capabilities that bring digital products and connected systems to life/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/services"\]/,
);
console.log(
  "PASS: Services overview Arabic and English content and route-specific localization are present.",
);

// Web Development service page
assert.match(pages, /تصميم وتطوير المواقع الإلكترونية/);
assert.match(pages, /نساعد الشركات والأعمال في مصر والإسكندرية/);
assert.match(pages, /Corporate Website Design/);
assert.match(pages, /Custom Web Development/);
assert.match(pages, /E-commerce Development/);
assert.match(pages, /Web Applications & Platforms/);
assert.match(pages, /Frontend, Backend & Integrations/);
assert.match(
  pages,
  /<Section29 \/>[\s\S]*?<Section30 \/>[\s\S]*?<Section7 localized \/>[\s\S]*?<Section35 service="web-development" \/>[\s\S]*?webDevelopmentFaqs[\s\S]*?arabicWebDevelopmentFaqs[\s\S]*?<Section17 localized \/>/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/services\/web-development"\]/,
);
console.log(
  "PASS: Web Development page Arabic and English content, related links, FAQs, and route-specific localization are present.",
);

// Data Analytics service page
assert.match(pages, /تحليل البيانات وذكاء الأعمال/);
assert.match(pages, /تساعدك Solvixy على فهم أداء أعمالك/);
assert.match(pages, /Power BI Dashboard Development/);
assert.match(pages, /Business Intelligence & KPI Reporting/);
assert.match(pages, /Sales & Customer Analytics/);
assert.match(pages, /Automated Reporting/);
assert.match(
  pages,
  /<Section33 \/>[\s\S]*?<Section34 \/>[\s\S]*?<Section7 localized \/>[\s\S]*?<Section35 service="data-analytics" \/>[\s\S]*?dataAnalyticsFaqs[\s\S]*?arabicDataAnalyticsFaqs[\s\S]*?<Section17 localized \/>/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/services\/data-analytics"\]/,
);
console.log(
  "PASS: Data Analytics page Arabic and English content, related links, FAQs, and route-specific localization are present.",
);

// AI Automation service page
assert.match(pages, /أتمتة الأعمال وسير العمل بالذكاء الاصطناعي/);
assert.match(pages, /تساعدك Solvixy على تحسين عمليات أعمالك/);
assert.match(pages, /AI Assistants & AI Agents/);
assert.match(pages, /Intelligent Chatbots/);
assert.match(pages, /AI Document Processing/);
assert.match(pages, /System & AI Integrations/);
assert.match(
  pages,
  /<Section31 \/>[\s\S]*?<Section32 \/>[\s\S]*?<Section7 localized \/>[\s\S]*?<Section35 service="ai-automation" \/>[\s\S]*?aiAutomationFaqs[\s\S]*?arabicAiAutomationFaqs[\s\S]*?<Section17 localized \/>/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/services\/ai-automation"\]/,
);
console.log(
  "PASS: AI Automation page Arabic and English content, related links, FAQs, and route-specific localization are present.",
);
assert.match(pages, /أعمالنا على أرض الواقع/);
assert.match(pages, /مشاريع حقيقية\. احتياجات أعمال حقيقية/);
assert.match(pages, /أكاديمية فلونزي/);
assert.match(pages, /جزيرة الحلانيات/);
assert.match(pages, /موقع دعوة زفاف/);
assert.match(pages, /لوحة بيانات الموظفين/);
assert.match(pages, /لوحة البيانات المالية/);
assert.match(pages, /689 موظفًا/);
assert.match(pages, /\$1\.4M/);
assert.match(pages, /9,441 ساعة إضافية/);
assert.match(pages, /523 إجازة غير مدفوعة/);
assert.match(pages, /FY 2013–2014/);
assert.match(interactiveSrc, /أخبرنا عن مشروعك/);
assert.match(interactiveSrc, /البريد الإلكتروني للعمل/);
assert.match(interactiveSrc, /الخدمة المطلوبة/);
assert.match(interactiveSrc, /ميزانية المشروع/);
assert.match(interactiveSrc, /يرجى إدخال الاسم الكامل/);
assert.match(interactiveSrc, /يرجى اختيار الخدمة المطلوبة/);
assert.match(interactiveSrc, /مرحبًا SOLVIXY/);
assert.match(interactiveSrc, /Hello SOLVIXY/);
assert.match(
  pages,
  /<Section20 localized \/>\s*<Section21 localized \/>\s*<Section17 localized \/>/,
);
assert.match(pages, /<FluenzyAcademyCaseStudy localized \/>/);
assert.match(pages, /<HallaniyatIslandCaseStudy localized \/>/);
assert.match(pages, /<WeddingInvitationCaseStudy localized \/>/);
assert.match(pages, /<EmployeesDashboardCaseStudy localized \/>/);
assert.match(pages, /<FinancialDashboardCaseStudy localized \/>/);
assert.match(
  pages,
  /<Section22 localized \/>\s*<Section17 localized \/>\s*<Section19 localized \/>/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/projects"\]/,
);
assert.match(
  readFileSync("src/styles.css", "utf8"),
  /main\[data-route="\/contact"\]/,
);
console.log(
  "PASS: Projects, project details, Contact page, Arabic/English WhatsApp, and route navigation localization are present.",
);
const vite = await createServer({
  configFile: "vite.config.ts",
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});
try {
  const {
    canonicalUrlForRoute,
    canonicalUrlForPath,
    routeMetadata,
    arabicRouteMetadata,
    routeMetadataForLocale,
    socialMetadataForRoute,
    hreflangAlternatesForRoute,
    supportedLocaleRoutePairs,
    serializeStructuredData,
    structuredDataForRoute,
    resolveLocaleRoute,
    localeSwitchRoute,
  } = await vite.ssrLoadModule("/src/Pages.tsx");
  const localeRoutePairs = [
    ["/", "/ar/"],
    ["/about", "/ar/about"],
    ["/services", "/ar/services"],
    ["/projects", "/ar/projects"],
    ["/contact", "/ar/contact"],
    ["/projects/fluenzy-academy", "/ar/projects/fluenzy-academy"],
    ["/projects/hallaniyat-island", "/ar/projects/hallaniyat-island"],
    ["/projects/wedding-invitation", "/ar/projects/wedding-invitation"],
    ["/projects/employees-dashboard", "/ar/projects/employees-dashboard"],
    ["/projects/financial-dashboard", "/ar/projects/financial-dashboard"],
    ["/services/web-development", "/ar/services/web-development"],
    ["/services/ai-automation", "/ar/services/ai-automation"],
    ["/services/data-analytics", "/ar/services/data-analytics"],
  ];
  assert.equal(localeRoutePairs.length, 13);
  assert.equal(Object.keys(routeMetadata).length, 15);
  assert.deepEqual(
    supportedLocaleRoutePairs.map(({ englishRoute, arabicRoute }) => [
      englishRoute,
      arabicRoute,
    ]),
    localeRoutePairs,
  );
  assert.deepEqual(
    Object.keys(arabicRouteMetadata).sort(),
    localeRoutePairs.map(([englishRoute]) => englishRoute).sort(),
  );
  for (const [englishRoute, arabicRoute] of localeRoutePairs) {
    const english = resolveLocaleRoute(englishRoute);
    assert.deepEqual(english, {
      locale: "en",
      baseRoute: englishRoute,
      canonicalRoute: englishRoute,
    });
    const arabic = resolveLocaleRoute(arabicRoute);
    assert.deepEqual(arabic, {
      locale: "ar",
      baseRoute: englishRoute,
      canonicalRoute: arabicRoute,
    });
    assert.equal(localeSwitchRoute(englishRoute), arabicRoute);
    assert.equal(localeSwitchRoute(arabicRoute), englishRoute);

    const englishMetadata = routeMetadata[englishRoute];
    const localizedEnglishMetadata = routeMetadataForLocale(englishRoute, "en");
    assert.strictEqual(localizedEnglishMetadata, englishMetadata);
    const arabicMetadata = routeMetadataForLocale(englishRoute, "ar");
    assert.ok(arabicMetadata, `Missing Arabic metadata for ${arabicRoute}`);
    assert.match(arabicMetadata.title, /[\u0600-\u06FF]/);
    assert.match(arabicMetadata.description, /[\u0600-\u06FF]/);
    assert.notEqual(arabicMetadata.title, englishMetadata.title);
    assert.notEqual(arabicMetadata.description, englishMetadata.description);
    assert.equal(
      canonicalUrlForPath(englishRoute),
      `https://solvixy.site${englishRoute}`,
    );
    assert.equal(
      canonicalUrlForPath(arabicRoute),
      `https://solvixy.site${arabicRoute}`,
    );
    const expectedHreflang = [
      { hreflang: "en", href: `https://solvixy.site${englishRoute}` },
      { hreflang: "ar-EG", href: `https://solvixy.site${arabicRoute}` },
    ];
    assert.deepEqual(
      hreflangAlternatesForRoute(englishRoute),
      expectedHreflang,
    );
    assert.deepEqual(hreflangAlternatesForRoute(arabicRoute), expectedHreflang);
    const englishSocialMetadata = socialMetadataForRoute(englishRoute, "en");
    const arabicSocialMetadata = socialMetadataForRoute(englishRoute, "ar");
    assert.ok(englishSocialMetadata && arabicSocialMetadata);
    assert.ok(
      englishSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:url" && content === expectedHreflang[0].href,
      ),
    );
    assert.ok(
      englishSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:title" && content === englishMetadata.ogTitle,
      ),
    );
    assert.ok(
      englishSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:description" &&
          content === englishMetadata.ogDescription,
      ),
    );
    assert.ok(
      englishSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:locale" && content === "en_US",
      ),
    );
    assert.ok(
      englishSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:locale:alternate" && content === "ar_EG",
      ),
    );
    assert.ok(
      arabicSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:url" && content === expectedHreflang[1].href,
      ),
    );
    assert.ok(
      arabicSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:title" && content === arabicMetadata.ogTitle,
      ),
    );
    assert.ok(
      arabicSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:description" &&
          content === arabicMetadata.ogDescription,
      ),
    );
    assert.ok(
      arabicSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:locale" && content === "ar_EG",
      ),
    );
    assert.ok(
      arabicSocialMetadata.openGraph.some(
        ({ property, content }) =>
          property === "og:locale:alternate" && content === "en_US",
      ),
    );
    assert.ok(
      arabicSocialMetadata.twitter.some(
        ({ name, content }) =>
          name === "twitter:title" && content === arabicMetadata.ogTitle,
      ),
    );
    assert.ok(
      arabicSocialMetadata.twitter.some(
        ({ name, content }) =>
          name === "twitter:description" &&
          content === arabicMetadata.ogDescription,
      ),
    );
    assert.ok(
      englishSocialMetadata.twitter.some(
        ({ name, content }) =>
          name === "twitter:title" && content === englishMetadata.ogTitle,
      ),
    );
    assert.ok(
      englishSocialMetadata.twitter.some(
        ({ name, content }) =>
          name === "twitter:description" &&
          content === englishMetadata.ogDescription,
      ),
    );
  }
  assert.deepEqual(resolveLocaleRoute("/ar"), {
    locale: "ar",
    baseRoute: "/",
    canonicalRoute: "/ar/",
  });
  assert.deepEqual(resolveLocaleRoute("/ar/"), {
    locale: "ar",
    baseRoute: "/",
    canonicalRoute: "/ar/",
  });
  for (const legalRoute of ["/privacy", "/terms"]) {
    assert.deepEqual(resolveLocaleRoute(legalRoute), {
      locale: "en",
      baseRoute: legalRoute,
      canonicalRoute: legalRoute,
    });
    assert.equal(localeSwitchRoute(legalRoute), legalRoute);
    assert.deepEqual(hreflangAlternatesForRoute(legalRoute), []);
    assert.equal(routeMetadataForLocale(legalRoute, "ar"), undefined);
    const unsupportedArabicLegalRoute = `/ar${legalRoute}`;
    assert.deepEqual(resolveLocaleRoute(unsupportedArabicLegalRoute), {
      locale: "ar",
      baseRoute: null,
      canonicalRoute: null,
    });
  }
  assert.equal(localeSwitchRoute("/ar/privacy"), "/");
  assert.equal(localeSwitchRoute("/ar/terms"), "/");
  const { prerenderRoutes, arabicPrerenderRoutes, renderRoute } =
    await vite.ssrLoadModule("/src/entry-server.tsx");
  assert.equal(prerenderRoutes.length, 15);
  assert.deepEqual(
    arabicPrerenderRoutes,
    localeRoutePairs.map(([, arabicRoute]) => arabicRoute),
  );
  for (const [, arabicRoute] of localeRoutePairs) {
    const arabicMarkup = renderRoute(arabicRoute);
    assert.match(
      arabicMarkup,
      /[\u0600-\u06FF]/,
      `Prerender output for ${arabicRoute} has no Arabic page content`,
    );
  }
  assert.deepEqual(resolveLocaleRoute("/does-not-exist"), {
    locale: "en",
    baseRoute: null,
    canonicalRoute: null,
  });
  assert.deepEqual(resolveLocaleRoute("/ar/does-not-exist"), {
    locale: "ar",
    baseRoute: null,
    canonicalRoute: null,
  });
  assert.equal(localeSwitchRoute("/does-not-exist"), "/ar/");
  assert.equal(localeSwitchRoute("/ar/does-not-exist"), "/");
  assert.deepEqual(resolveLocaleRoute("/about/"), {
    locale: "en",
    baseRoute: null,
    canonicalRoute: null,
  });
  assert.deepEqual(resolveLocaleRoute("/ar/about/"), {
    locale: "ar",
    baseRoute: null,
    canonicalRoute: null,
  });
  console.log(
    "PASS: 13 supported locale pairs, English-only legal routes, homepage normalization, and unknown/trailing-slash routes.",
  );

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
    description:
      "Multidisciplinary engineering, built around the needs of your business.",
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
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "City", name: "Alexandria" },
      ],
    });
  }
  for (const route of routes.filter(
    (route) =>
      route !== "/" &&
      !expectedServices.some((service) => service.route === route),
  )) {
    assert.equal(
      structuredDataForRoute(route),
      null,
      `Unexpected schema for ${route}`,
    );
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
  console.log(
    "PASS: route-specific structured data, IDs, provider links, exclusions, and safe serialization.",
  );
} finally {
  await vite.close();
}
