import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { createServer } from "vite";

const vite = await createServer({
  configFile: "vite.config.ts",
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function assertExactTags(route, label, head, pattern, expectedTags) {
  const actualTags = [...head.matchAll(pattern)].map(([tag]) => tag);
  if (actualTags.length !== expectedTags.length) {
    throw new Error(
      `Cannot prerender ${route}: expected ${expectedTags.length} ${label} tag(s), found ${actualTags.length}.`,
    );
  }
  for (const expectedTag of expectedTags) {
    if (actualTags.filter((tag) => tag === expectedTag).length !== 1) {
      throw new Error(
        `Cannot prerender ${route}: expected exactly one matching ${label} tag.`,
      );
    }
  }
}

try {
  const {
    isWinterThemeActive,
    prerenderRoutes,
    arabicPrerenderRoutes,
    supportedLocaleRoutePairs,
    renderRoute,
    canonicalUrlForRoute,
    canonicalUrlForPath,
    routeMetadataForLocale,
    hreflangAlternatesForRoute,
    socialMetadataForRoute,
    serializeStructuredData,
    structuredDataForRoute,
    routeMetadata,
    fallbackRouteMetadata,
  } = await vite.ssrLoadModule("/src/entry-server.tsx");
  if (arabicPrerenderRoutes.length !== supportedLocaleRoutePairs.length) {
    throw new Error(
      "Cannot prerender Arabic routes: route-pair and Arabic route counts differ.",
    );
  }
  if (
    arabicPrerenderRoutes.some(
      (route) =>
        !supportedLocaleRoutePairs.some(
          ({ arabicRoute }) => arabicRoute === route,
        ),
    )
  ) {
    throw new Error(
      "Cannot prerender Arabic routes: an unsupported route is present in the prerender list.",
    );
  }
  const template = await readFile("dist/index.html", "utf8");
  const rootPlaceholder = '<div id="root"></div>';
  if (!template.includes(rootPlaceholder)) {
    throw new Error(
      `Cannot prerender routes: expected root placeholder ${rootPlaceholder} was not found in dist/index.html.`,
    );
  }

  const winter = isWinterThemeActive();
  const winterAttribute = `data-prerender-winter="${winter}"`;
  if (winter) {
    console.warn(
      "Seasonal content is included in prerendered HTML. Rebuild after January 15, 2027 to remove it from the deployed static pages.",
    );
  }

  function createRouteDocument(
    route,
    metadata,
    markup,
    canonicalUrl,
    socialMetadata,
    structuredData,
    locale = "en",
    hreflangAlternates = [],
  ) {
    const expectedH1 = markup.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
    if (!expectedH1) {
      throw new Error(
        `Cannot prerender ${route}: the rendered route has no primary H1.`,
      );
    }
    if (locale === "ar" && !/[\u0600-\u06FF]/.test(markup)) {
      throw new Error(
        `Cannot prerender ${route}: the rendered page has no Arabic content.`,
      );
    }

    const renderedRoot = `<div id="root">${markup}</div>`;
    const titleTag = `<title>${escapeHtml(metadata.title)}</title>`;
    const descriptionTag = `<meta name="description" content="${escapeHtml(metadata.description)}" />`;
    const canonicalTag = canonicalUrl
      ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
      : null;
    const openGraphTags =
      socialMetadata?.openGraph.map(
        ({ property, content }) =>
          `<meta property="${property}" content="${escapeHtml(content)}" />`,
      ) ?? [];
    const twitterTags =
      socialMetadata?.twitter.map(
        ({ name, content }) =>
          `<meta name="${name}" content="${escapeHtml(content)}" />`,
      ) ?? [];
    const socialTags = [...openGraphTags, ...twitterTags];
    const hreflangTags = hreflangAlternates.map(
      ({ hreflang, href }) =>
        `<link rel="alternate" hreflang="${escapeHtml(hreflang)}" href="${escapeHtml(href)}" data-solvixy-hreflang="true" />`,
    );
    const structuredDataTag = structuredData
      ? `<script type="application/ld+json" id="solvixy-structured-data">${serializeStructuredData(structuredData)}</script>`
      : null;
    const fontPreloadTags =
      locale === "ar"
        ? [
            '<link rel="preload" href="/fonts/Alexandria-VariableFont_wght.ttf" as="font" type="font/ttf" crossorigin />',
          ]
        : [
            '<link rel="preload" href="/fonts/CabinetGrotesk_Complete/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2" as="font" type="font/woff2" crossorigin />',
            '<link rel="preload" href="/fonts/ClashDisplay_Complete/Fonts/WEB/fonts/ClashDisplay-Variable.woff2" as="font" type="font/woff2" crossorigin />',
          ];
    const headTags = [
      ...fontPreloadTags,
      ...(canonicalTag ? [canonicalTag] : []),
      ...socialTags,
      ...hreflangTags,
      ...(structuredDataTag ? [structuredDataTag] : []),
    ].map((tag) => `    ${tag}`);
    const html = template
      .replace(rootPlaceholder, renderedRoot)
      .replace(/<title>[\s\S]*?<\/title>/, titleTag)
      .replace(/<meta\s+name=["']description["'][^>]*>/i, descriptionTag)
      .replace(/\s*<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
      .replace(/\s*<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "")
      .replace(
        /\s*<script\b(?=[^>]*\btype\s*=\s*["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
        "",
      )
      .replace(
        "</head>",
        `${headTags.length ? `${headTags.join("\n")}\n` : ""}  </head>`,
      )
      .replace(
        /<html\b[^>]*>/i,
        `<html lang="${locale === "ar" ? "ar" : "en"}" dir="${locale === "ar" ? "rtl" : "ltr"}" ${winterAttribute}>`,
      );

    if (!markup.trim() || !html.includes(renderedRoot)) {
      throw new Error(
        `Cannot prerender ${route}: the root did not receive rendered content.`,
      );
    }
    if (!html.includes(expectedH1)) {
      throw new Error(
        `Cannot prerender ${route}: its primary H1 is missing from the generated document.`,
      );
    }
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
    if (!head) {
      throw new Error(
        `Cannot prerender ${route}: the generated document has no head.`,
      );
    }
    assertExactTags(route, "title", head, /<title\b[^>]*>[\s\S]*?<\/title>/gi, [
      titleTag,
    ]);
    assertExactTags(
      route,
      "description",
      head,
      /<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/gi,
      [descriptionTag],
    );
    assertExactTags(
      route,
      "canonical",
      head,
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi,
      canonicalTag ? [canonicalTag] : [],
    );
    assertExactTags(
      route,
      "Open Graph",
      head,
      /<meta\b(?=[^>]*\bproperty=["']og:[^"']+["'])[^>]*>/gi,
      openGraphTags,
    );
    assertExactTags(
      route,
      "Twitter",
      head,
      /<meta\b(?=[^>]*\bname=["']twitter:[^"']+["'])[^>]*>/gi,
      twitterTags,
    );
    assertExactTags(
      route,
      "hreflang",
      head,
      /<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>/gi,
      hreflangTags,
    );
    const htmlAttributes = html.match(/<html\b([^>]*)>/i)?.[1] ?? "";
    if (
      !new RegExp(`\\blang=["']${locale === "ar" ? "ar" : "en"}["']`).test(
        htmlAttributes,
      ) ||
      !new RegExp(`\\bdir=["']${locale === "ar" ? "rtl" : "ltr"}["']`).test(
        htmlAttributes,
      )
    ) {
      throw new Error(
        `Cannot prerender ${route}: document language or direction is incorrect.`,
      );
    }
    if (hreflangTags.length !== 0 && hreflangTags.length !== 2) {
      throw new Error(
        `Cannot prerender ${route}: expected a reciprocal two-language hreflang pair.`,
      );
    }
    const jsonLdPattern =
      /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi;
    assertExactTags(
      route,
      "JSON-LD",
      html,
      jsonLdPattern,
      structuredDataTag ? [structuredDataTag] : [],
    );
    for (const [script] of html.matchAll(
      /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi,
    )) {
      const payload = script.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i)?.[1];
      if (payload === undefined) {
        throw new Error(
          `Cannot prerender ${route}: JSON-LD script content is missing.`,
        );
      }
      try {
        JSON.parse(payload);
      } catch (error) {
        throw new Error(
          `Cannot prerender ${route}: JSON-LD is not valid JSON (${error.message}).`,
        );
      }
    }

    return html;
  }

  for (const route of prerenderRoutes) {
    const markup = renderRoute(route);
    const outputPath = route === "/" ? "dist/index.html" : `dist${route}.html`;
    const metadata = routeMetadata[route];
    if (!metadata) {
      throw new Error(`Cannot prerender ${route}: route metadata is missing.`);
    }
    const html = createRouteDocument(
      route,
      metadata,
      markup,
      canonicalUrlForRoute(route),
      socialMetadataForRoute(route),
      structuredDataForRoute(route),
      "en",
      hreflangAlternatesForRoute(route),
    );

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, "utf8");
  }

  for (const { englishRoute, arabicRoute } of supportedLocaleRoutePairs) {
    if (!arabicPrerenderRoutes.includes(arabicRoute)) {
      throw new Error(
        `Cannot prerender ${arabicRoute}: it is missing from the supported Arabic route list.`,
      );
    }
    const markup = renderRoute(arabicRoute);
    const metadata = routeMetadataForLocale(englishRoute, "ar");
    if (!metadata) {
      throw new Error(
        `Cannot prerender ${arabicRoute}: Arabic route metadata is missing.`,
      );
    }
    const outputPath =
      arabicRoute === "/ar/" ? "dist/ar/index.html" : `dist${arabicRoute}.html`;
    const html = createRouteDocument(
      arabicRoute,
      metadata,
      markup,
      canonicalUrlForPath(arabicRoute),
      socialMetadataForRoute(englishRoute, "ar"),
      structuredDataForRoute(englishRoute, "ar"),
      "ar",
      hreflangAlternatesForRoute(arabicRoute),
    );
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, "utf8");
  }

  const notFoundMarkup = renderRoute("/__not-found__");
  const notFoundHtml = createRouteDocument(
    "/__not-found__",
    fallbackRouteMetadata,
    notFoundMarkup,
  );
  await writeFile("dist/404.html", notFoundHtml, "utf8");

  const sitemapRoutes = [...prerenderRoutes, ...arabicPrerenderRoutes];

  const sitemapEntries = sitemapRoutes
    .map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(canonicalUrlForPath(route))}</loc>\n  </url>`,
    )
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  await writeFile("dist/sitemap.xml", sitemap, "utf8");
  console.log(
    `Prerendered ${prerenderRoutes.length} English routes and ${arabicPrerenderRoutes.length} Arabic routes, a 404 page, and sitemap.xml.`,
  );
} finally {
  await vite.close();
}
