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
  const { isWinterThemeActive, prerenderRoutes, renderRoute, routeTitles } = await vite.ssrLoadModule(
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

  function createRouteDocument(route, title, markup) {
    const expectedH1 = markup.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
    if (!expectedH1) {
      throw new Error(`Cannot prerender ${route}: the rendered route has no primary H1.`);
    }

    const renderedRoot = `<div id="root">${markup}</div>`;
    const html = template
      .replace(rootPlaceholder, renderedRoot)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)} | SOLVIXY</title>`)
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

    return html;
  }

  for (const route of prerenderRoutes) {
    const markup = renderRoute(route);
    const outputPath = route === "/" ? "dist/index.html" : `dist${route}.html`;
    const title = routeTitles[route];
    const html = createRouteDocument(route, title, markup);

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, "utf8");
  }

  const notFoundMarkup = renderRoute("/__not-found__");
  const notFoundHtml = createRouteDocument(
    "/__not-found__",
    "Page not found",
    notFoundMarkup,
  );
  await writeFile("dist/404.html", notFoundHtml, "utf8");
  console.log(`Prerendered ${prerenderRoutes.length} routes and a 404 page.`);
} finally {
  await vite.close();
}
