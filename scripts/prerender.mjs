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

try {
  const {
    isWinterThemeActive,
    prerenderRoutes,
    renderRoute,
    canonicalUrlForRoute,
    routeMetadata,
    fallbackRouteMetadata,
  } = await vite.ssrLoadModule(
    "/src/entry-server.tsx",
  );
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

  function createRouteDocument(route, metadata, markup, canonicalUrl) {
    const expectedH1 = markup.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
    if (!expectedH1) {
      throw new Error(`Cannot prerender ${route}: the rendered route has no primary H1.`);
    }

    const renderedRoot = `<div id="root">${markup}</div>`;
    const descriptionTag = `<meta name="description" content="${escapeHtml(metadata.description)}" />`;
    const canonicalTag = canonicalUrl
      ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
      : null;
    const openGraphTags = [
      `<meta property="og:title" content="${escapeHtml(metadata.ogTitle)}" />`,
      `<meta property="og:description" content="${escapeHtml(metadata.ogDescription)}" />`,
    ].join("\n    ");
    const html = template
      .replace(rootPlaceholder, renderedRoot)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
      .replace(/<meta\s+name=["']description["'][^>]*>/i, descriptionTag)
      .replace(/\s*<meta\s+property=["']og:(?:title|description)["'][^>]*>/gi, "")
      .replace(
        "</head>",
        `    ${canonicalTag ? `${canonicalTag}\n    ` : ""}${openGraphTags}\n  </head>`,
      )
      .replace(
        '<html lang="en">',
        `<html lang="en" ${winterAttribute}>`,
      );

    if (!markup.trim() || !html.includes(renderedRoot)) {
      throw new Error(`Cannot prerender ${route}: the root did not receive rendered content.`);
    }
    if (!html.includes(expectedH1)) {
      throw new Error(`Cannot prerender ${route}: its primary H1 is missing from the generated document.`);
    }
    const expectedMetadataTags = [
      descriptionTag,
      ...openGraphTags.split("\n    "),
      ...(canonicalTag ? [canonicalTag] : []),
    ];
    for (const tag of expectedMetadataTags) {
      if (!html.includes(tag)) {
        throw new Error(`Cannot prerender ${route}: expected metadata is missing from the generated document.`);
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

  const sitemapEntries = prerenderRoutes
    .map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(canonicalUrlForRoute(route))}</loc>\n  </url>`,
    )
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  await writeFile("dist/sitemap.xml", sitemap, "utf8");
  console.log(
    `Prerendered ${prerenderRoutes.length} routes, a 404 page, and sitemap.xml.`,
  );
} finally {
  await vite.close();
}
