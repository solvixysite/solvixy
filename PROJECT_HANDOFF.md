# Solvixy Project Handoff

## 1. Project overview

Solvixy is a bilingual studio website presenting web development, data analytics and business intelligence, and AI automation services. It describes the studio, showcases client and concept work, supports project discovery, and gives prospective clients a contact path. The project is a static React/Vite site with prerendered route documents; no application server or database is defined in this repository.

The repository remote is `https://github.com/solvixysite/solvixy`. The production URL supplied for this handoff is `https://solvixy.site/`. Neither the active hosting account nor current production behavior was verified for this documentation task.

## 2. Brand and approved design constraints

- Preserve the existing SOLVIXY identity, logos, original project imagery, and dark/light theme.
- The current CSS tokens include charcoal `#181818`, lime `#a3e635`, and soft background `#f4f6f2`. Keep the established editorial typography, spacing, responsive system, and motion language.
- Respect reduced-motion preferences and the existing focus-visible treatment.
- Do not mirror brand marks or data visualizations on Arabic routes. Use route-scoped RTL behavior.
- Do not invent client results, testimonials, measurements, technical claims, or deliverables. Dashboard values are illustrative unless source content explicitly says otherwise.
- Preserve About page metrics, project disclaimers, and the exact dashboard figures, labels, definitions, and known inconsistencies.

## 3. Stack and dependencies

`package.json` is authoritative for scripts and package versions. The project uses:

- React 19 and React DOM 19
- TypeScript 5.8
- Vite 6 with the React plugin
- React Router DOM 7
- Framer Motion 12
- Wrangler 4 as a development dependency
- Node.js `>=22.19.0` per `package.json`

There is a committed `package-lock.json`. No environment variables are declared as required by the current source/configuration.

## 4. Repository map

- `src/main.tsx` — client entry; uses `createRoot` in development and hydrates prerendered HTML in production.
- `src/App.tsx` — app shell, route resolution, shared header/footer, theme, page transitions, document language/direction, runtime head metadata, and brief context.
- `src/Pages.tsx` — page components, English and Arabic page content, route metadata, supported locale-pair map, canonical/social/hreflang helpers, and current structured data.
- `src/locale.tsx` — locale React context and hook used by localized shared components.
- `src/Interactive.tsx` — reusable interactive sections, project discovery, contact form, FAQ, and process UI.
- `src/data.ts` — service catalog, Arabic service data, FAQs, process stages, and social links.
- `src/StudioHero.tsx` — hero visual, demo panels, and service artwork.
- `src/SeasonOffers.tsx`, `src/SnowFall.tsx`, `src/SnowDrift.tsx`, `src/WinterContext.tsx`, `src/WinterIcons.tsx`, `src/WinterGarland.tsx`, `src/ChristmasDecorations.tsx`, `src/winter.ts`, `src/winterEngine.ts` — seasonal display and date/theme logic.
- `src/styles.css` — shared design system, responsive styles, theme styles, and route-scoped layout rules.
- `src/entry-server.tsx` — server-side React renderer for prerendering and exports route/metadata helpers to the build script.
- `scripts/prerender.mjs` — builds static route HTML, validates generated head tags, writes `dist/404.html`, and currently writes the English-only sitemap.
- `scripts/check-source.mjs` — source-level assertions plus Vite SSR checks for route pairs, content, metadata helpers, and localization.
- `public/` — logos, social image, and project images. Treat these as user-provided assets; do not move, replace, or delete them without approval.
- `index.html` — Vite/prerender document template.
- `vercel.json` and `wrangler.jsonc` — two deployment-related configurations are present; the active production provider is not established here.
- `README.md` — older project notes; see known documentation drift below.

## 5. Application architecture and routing

The site uses `BrowserRouter` in the browser and `StaticRouter` for prerendering. `routes` in `src/Pages.tsx` maps the English base paths to page components. The locale resolver maps supported Arabic paths back to those same page components, while `LocaleProvider` selects localized UI/content. Unknown paths render the not-found page.

The supported locale-pair source is `supportedLocaleRoutePairs` in `src/Pages.tsx`. Keep it at exactly these 13 pairs:

1. `/` ↔ `/ar/`
2. `/about` ↔ `/ar/about`
3. `/services` ↔ `/ar/services`
4. `/projects` ↔ `/ar/projects`
5. `/contact` ↔ `/ar/contact`
6. `/projects/fluenzy-academy` ↔ `/ar/projects/fluenzy-academy`
7. `/projects/hallaniyat-island` ↔ `/ar/projects/hallaniyat-island`
8. `/projects/wedding-invitation` ↔ `/ar/projects/wedding-invitation`
9. `/projects/employees-dashboard` ↔ `/ar/projects/employees-dashboard`
10. `/projects/financial-dashboard` ↔ `/ar/projects/financial-dashboard`
11. `/services/web-development` ↔ `/ar/services/web-development`
12. `/services/ai-automation` ↔ `/ar/services/ai-automation`
13. `/services/data-analytics` ↔ `/ar/services/data-analytics`

Privacy and Terms remain at `/privacy` and `/terms` only. Their page-local language toggles are separate from URL localization and keep their own browser preferences. Do not add `/ar/privacy` or `/ar/terms`.

The Arabic footer keeps its Arabic Privacy and Terms labels while linking to `/privacy` and `/terms`. The Arabic contact form privacy notice links to `/privacy`. These are English-URL-only legal pages; their existing internal language toggles remain independent.

## 6. English/Arabic localization

The URL determines locale for the 13 supported pairs. `resolveLocaleRoute` supplies locale, English base route, and canonical route. `LocaleProvider` exposes locale to shared UI. `App.tsx` updates the document's `lang` and `dir`; prerendered English documents use `lang="en" dir="ltr"`, Arabic documents use `lang="ar" dir="rtl"`.

Page and shared components select Arabic copy through their `localized` props and the locale hook. Arabic links should use an Arabic equivalent when one exists. The English Privacy and Terms URL remains English even when their internal legal text toggle displays Arabic.

## 7. SEO status

### Implemented in the current source/build

- Route metadata exists for 15 English routes and 13 Arabic routes. English and Arabic title, description, Open Graph title/description/URL, and Twitter title/description are selected by locale.
- Canonicals are self-referencing absolute URLs under `https://solvixy.site` for supported pages.
- Each of the 13 supported pairs has reciprocal `en` and `ar-EG` hreflang links. No `x-default` is emitted. Privacy, Terms, and 404 have no hreflang pair.
- The prerender process writes 15 English HTML pages and 13 Arabic HTML pages under `dist/`, plus a 404 page. Head tags and Arabic document attributes are checked during prerender.
- Open Graph locale tags use `en_US` and `ar_EG`; the paired locale is included as the alternate locale.
- `public/robots.txt` currently contains the sitemap URL and no explicit disallow rules.

### Still owned by the original project owner

- The current generated `dist/sitemap.xml` still contains the 15 English URLs only. Sitemap localization and hreflang sitemap entries are not implemented in this stage.
- Structured data currently includes Organization and WebSite data on the English homepage and Service data on the three English service-detail routes. Arabic prerendering passes the existing base-route structured data through; localized schema has not been implemented. Further JSON-LD review/changes belong to the original project owner.
- Search Console, indexing, live canonical/hreflang behavior, production crawls, and any production SEO decisions have not been verified.

Do not change metadata, canonicals, hreflang, prerendering, sitemap, structured data, robots, or related SEO code without explicit approval from the original project owner.

## 8. Shared components and data

`Pages.tsx` owns route-level page composition and most case-study content. `Interactive.tsx` supplies reusable discovery, form, FAQ, and process behavior. `data.ts` supplies service/FAQ/process content. Avoid duplicating service definitions in page components when an existing catalog provides them.

The projects page separates real client projects (Fluenzy Academy and Hallaniyat Island) from concept work (Wedding Invitation, Employees Dashboard, and Financial Dashboard). Preserve that distinction and all project disclaimers. Wedding RSVP/date details are illustrative and its demo link contains a placeholder WhatsApp destination. Employees Dashboard figures must remain 689 employees, $1.4M payroll, 9,441 overtime hours, and 523 unpaid leaves. Keep Financial Dashboard figures, labels, definitions, reporting periods, disclaimers, and existing inconsistencies unchanged.

## 9. Contact form and WhatsApp

`ContactForm` is in `src/Interactive.tsx`. Name and service are required; email, company, budget, and project description remain optional (the description has a minimum length constraint if supplied). The form creates a localized message and navigates to the existing business WhatsApp URL. It does not post to an application backend or store submissions. The user still reviews/sends the prepared message in WhatsApp.

The Discovery component stores its selected service and description in in-memory React context in `App.tsx`, then navigates to Contact. It is not a persistent server-side lead record. Preserve the Arabic service option/value consistency and the existing English values/message when changing it.

## 10. Completed work and worktree state

The current source includes the bilingual Stage 3D page/content work, route-scoped RTL support, the 13-pair route definition and legal URL exclusions, Arabic case-study/accessibility updates, and Stage 2 localized metadata/prerendering described above. The latest available local validation in this workspace reported `typecheck`, `test:source`, build, generated-output audit, and `git diff --check` passing. The build emitted a JavaScript chunk-size warning and a seasonal-content warning; see Known issues.

Before these handoff documents were created, `git status --short` showed:

```text
 M scripts/check-source.mjs
 M scripts/prerender.mjs
 M src/App.tsx
 M src/Interactive.tsx
 M src/Pages.tsx
 M src/SeasonOffers.tsx
 M src/StudioHero.tsx
 M src/data.ts
 M src/entry-server.tsx
 M src/styles.css
?? Microsoft/
?? src/locale.tsx
```

These changes are uncommitted work that predates this documentation task. Do not assume they are disposable or reset/recreate them. `Microsoft/Windows/PowerShell/ModuleAnalysisCache` is an untracked local cache observed in the worktree; it was not inspected beyond its path and must not be removed as part of normal project cleanup. `dist/`, `.wrangler/`, and `node_modules/` are ignored by `.gitignore`.

The branch observed was `main`; `origin` points to the repository URL above. No commit, push, deployment, or GitHub workflow verification was performed. No `.github` workflow files were found in the repository listing.

## 11. Ownership and remaining work

### Original project owner

The original owner retains all SEO responsibility:

- Bilingual SEO review and decisions.
- Remaining SEO Stage 3: sitemap localization and Structured Data review/implementation.
- Egyptian-market keyword research and keyword mapping.
- On-page SEO, English/Arabic SEO content strategy, internal-link strategy, image SEO, backlink/authority strategy, Search Console, indexing, monitoring, and production SEO decisions.
- Browser navigation and production validation of the recent SEO work.

The original owner also owns Performance & Loading, scheduled to start December 30, 2026 (per the handoff request). This includes Lighthouse/Core Web Vitals, LCP/INP/CLS analysis, bundle analysis, images/fonts/lazy loading, code splitting where justified, animation performance, and loading experience. Do not start or alter that work without the owner's explicit request.

### Teammate

The teammate owns non-SEO workstreams assigned to them: UX/conversion, responsive and cross-browser checks, accessibility, security/privacy review, content/brand trust review, technical maintenance/QA, and other explicitly assigned non-SEO development. Technical QA may validate functionality, route behavior, builds, and regressions; performance measurements and optimization decisions remain with the original owner.

### Collaboration boundary

Coordinate before changing anything overlapping SEO metadata/routing, prerendering, sitemap/structured data, or performance code/configuration. Keep work on separate branches or clearly scoped changes, inspect shared worktree state before editing, and review diffs before merging. Do not silently overwrite parallel work.

## 12. Known issues and deferred improvements

- Sitemap remains English-only; Stage 3 is pending with the original owner.
- Structured Data is partial and not localized; Stage 3 is pending with the original owner.
- No browser QA or production deployment check has been completed for the latest bilingual SEO/prerender work.
- Build currently reports a minified JavaScript chunk above 500 kB. Performance investigation/optimization is reserved for the original owner.
- Build warned that seasonal content was included and should be rebuilt after January 15, 2027 to remove it. Confirm the current date logic/output before release.
- `README.md` contains older claims that the app uses hash routes, older verification limitations, and a Vercel-only workflow. Current source uses `BrowserRouter` path routes, package scripts differ from those old verification notes, and both `vercel.json` and `wrangler.jsonc` exist. Update README/deployment docs only after the active host and workflow are confirmed.
- The active production provider/account, production HTTP status behavior, live route coverage, and current browser rendering were not verified.

## 13. Validation commands

Run from the repository root:

```powershell
npm.cmd run typecheck
npm.cmd run test:source
npm.cmd run build
git diff --check
```

- `typecheck` runs `tsc --noEmit`.
- `test:source` runs `scripts/check-source.mjs`, with source assertions and Vite SSR checks for route, locale, content, and metadata helpers.
- `build` runs typecheck, Vite production build, then `scripts/prerender.mjs`. It writes to ignored `dist/`, including the 28 supported pages, 404, and current sitemap. Inspect generated HTML and route counts after it completes.
- `git diff --check` checks tracked changes for whitespace errors. Review untracked documentation/files separately because they are not included in ordinary `git diff` until staged.

These commands do not establish browser QA or production deployment correctness.

## 14. Build, deployment, and GitHub collaboration

Use `npm install` for dependency installation, `npm.cmd run dev` for local Vite, `npm.cmd run build` for the production bundle/prerender, and `npm.cmd run preview` to serve built `dist/` locally. Windows command examples use `npm.cmd` to avoid PowerShell shim ambiguity.

Deployment source of truth is unresolved: `vercel.json` configures Vercel and `wrangler.jsonc` configures Cloudflare assets. `README.md` describes Vercel, but that alone does not prove Vercel serves production. Confirm with the project owner before any deployment or configuration change. Do not deploy as part of ordinary validation.

The configured `origin` is `https://github.com/solvixysite/solvixy.git`. No CI workflow was found. For collaboration, use a focused branch and pull request, include validation output and a concise diff summary, and get explicit owner approval before commit/push/deploy actions. Never force-push or rewrite shared history as a cleanup step.

## 15. Release checklist

- [ ] Confirm branch and `git status --short`; preserve existing uncommitted work.
- [ ] Confirm the active deployment provider and owner-approved release plan.
- [ ] Run typecheck, source tests, build, and `git diff --check`.
- [ ] Inspect `dist/`: 15 English pages, 13 Arabic pages, Arabic `lang`/`dir`, localized metadata, reciprocal alternates, no legal Arabic pages, and a working 404 document.
- [ ] Have the original owner review SEO Stage 3 changes, sitemap, Structured Data, and Search Console/indexing plan.
- [ ] Have the original owner review all Performance & Loading work and measurements.
- [ ] Complete browser/responsive/accessibility/security checks appropriate to the release; do not mark them complete based only on source/build tests.
- [ ] Recheck client/concept labels, legal toggles, dashboard data/disclaimers, and placeholder demo links.
- [ ] Inspect the final diff and ensure no user assets or unrelated files changed.
- [ ] Commit, push, merge, or deploy only with explicit authorization.
