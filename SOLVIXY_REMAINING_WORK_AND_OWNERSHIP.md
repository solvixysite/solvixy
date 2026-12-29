# Solvixy — Remaining Work & Ownership Plan

**Project:** Solvixy  
**Production URL:** https://solvixy.site/  
**Repository:** https://github.com/solvixysite/solvixy  
**Last updated:** 29 December 2026

This document is the working checklist for the remaining website work. It supplements `PROJECT_HANDOFF.md` and `AGENTS.md`; it does not replace either file.

The purpose is to make the unfinished work visible, assign clear ownership, and prevent SEO or performance work from being changed accidentally while the two owners work in parallel.

---

## 1. Ownership — agreed division of work

### Original project owner — Adham

Adham is responsible for **all SEO work** and **all Performance & Loading work**.

This includes research, audits, implementation decisions, code/configuration changes, measurement, Search Console, and production SEO/performance verification.

**SEO ownership includes:**
- Technical SEO and bilingual SEO.
- Sitemap localization and hreflang sitemap entries.
- Structured Data / JSON-LD review and implementation.
- Keyword research for the Egyptian market and keyword mapping.
- Search intent analysis and page-to-keyword mapping.
- On-page SEO and English/Arabic content optimization.
- Metadata, canonical, hreflang, indexing, and crawlability decisions.
- Internal linking and page hierarchy from an SEO perspective.
- Image SEO: filenames, alt text, context, and discoverability.
- Backlink and authority strategy, directories, and link-quality review.
- Google Search Console, indexing requests, coverage/indexing reports, Search Performance, and ongoing monitoring.
- Browser and production verification specifically for SEO behavior.

**Performance & Loading ownership includes:**
- Lighthouse audits and performance baselines.
- Core Web Vitals: LCP, INP, and CLS.
- Bundle analysis and justified code-splitting decisions.
- Image optimization, responsive image delivery, and lazy loading.
- Font loading and font-related layout shifts.
- Animation and interaction performance.
- Loading experience and performance regressions.
- Performance measurements and production performance verification.

The teammate must not start, change, or optimize SEO or Performance & Loading without Adham's explicit request and coordination.

### Teammate

The teammate is responsible for **all other remaining non-SEO workstreams** listed in this document:

1. UX & Conversion Optimization.
2. Responsive Design & Cross-Browser Testing.
3. Accessibility.
4. Security & Privacy review.
5. Content & Brand Trust review (content accuracy and trust presentation, not SEO strategy).
6. Technical Maintenance & Functional QA.

The teammate may test whether pages, routes, forms, navigation, and interactions work correctly. However, performance measurements and optimization decisions remain Adham's responsibility.

### Shared working rules

- Work on separate branches and use focused pull requests where practical.
- Before editing, inspect the current branch, `git status`, and relevant files. Preserve all existing work.
- Do not reset, clean, restore, or overwrite another person's changes.
- Coordinate before touching shared components or files that overlap with another workstream.
- The teammate must coordinate with Adham before any change that could affect SEO routing, metadata, prerendering, sitemap, Structured Data, robots, or performance-related code/configuration.
- Do not change Cloudflare, Vercel, DNS, domain, or production deployment settings without explicit approval.
- Do not commit, push, merge, or deploy on another person's behalf without authorization.
- Do not mark an item complete based only on a source-code assertion if it requires browser, device, or production verification.
- Do not invent client results, testimonials, metrics, deliverables, or technical claims.

---

## 2. Current baseline — what is already implemented

The following is the known project baseline from the current handoff and the latest reported work. It is not a claim that every item has been independently re-tested against production.

### Bilingual routes and localization
- The site supports exactly 13 English/Arabic URL pairs:
  - `/` ↔ `/ar/`
  - `/about` ↔ `/ar/about`
  - `/services` ↔ `/ar/services`
  - `/projects` ↔ `/ar/projects`
  - `/contact` ↔ `/ar/contact`
  - `/projects/fluenzy-academy` ↔ `/ar/projects/fluenzy-academy`
  - `/projects/hallaniyat-island` ↔ `/ar/projects/hallaniyat-island`
  - `/projects/wedding-invitation` ↔ `/ar/projects/wedding-invitation`
  - `/projects/employees-dashboard` ↔ `/ar/projects/employees-dashboard`
  - `/projects/financial-dashboard` ↔ `/ar/projects/financial-dashboard`
  - `/services/web-development` ↔ `/ar/services/web-development`
  - `/services/ai-automation` ↔ `/ar/services/ai-automation`
  - `/services/data-analytics` ↔ `/ar/services/data-analytics`
- English URLs remain unchanged.
- Arabic routes use Arabic content and route-scoped RTL behavior.
- Privacy and Terms remain at `/privacy` and `/terms`; `/ar/privacy` and `/ar/terms` are not supported routes.
- The Arabic footer's Privacy and Terms links now point to `/privacy` and `/terms`, and the Arabic Contact form privacy notice points to `/privacy`. Arabic labels remain localized.
- The legal pages retain their existing internal language toggles.

### SEO implementation already present
- Route metadata is implemented for 15 English routes and 13 Arabic routes.
- Localized title, description, Open Graph, and Twitter metadata are implemented.
- Self-referencing canonical URLs use `https://solvixy.site`.
- The 13 supported locale pairs have reciprocal `en` and `ar-EG` hreflang links; no `x-default` is emitted.
- The prerender process generates 15 English pages and 13 Arabic pages, plus a 404 document.
- `robots.txt` contains the sitemap URL and no explicit disallow rules.

### Existing validation
The latest reported validation for the Arabic legal-link fix passed:
- `npm.cmd run typecheck`
- `npm.cmd run test:source`
- `git diff --check`

Earlier Stage 2 work also reported successful typecheck, source tests, production build, and prerender checks. These earlier results do not replace a fresh build or browser/production QA before release.

---

## 3. Adham's remaining work

### A. SEO — owner: Adham

**Known outstanding items**
- [ ] Localize the sitemap for the 13 English/Arabic route pairs.
- [ ] Add the appropriate hreflang alternate entries to the sitemap, following the approved locale-pair rules.
- [ ] Review and complete Structured Data / JSON-LD for the bilingual site where appropriate.
- [ ] Verify schema output on the intended routes and ensure it does not appear on unsupported routes or the 404 page.
- [ ] Review whether Organization, WebSite, and Service structured data are accurate and consistent with visible page content.
- [ ] Perform Egyptian-market keyword research.
- [ ] Map target keywords to the homepage, About, Services, service-detail pages, Projects, case studies, and Contact page as appropriate.
- [ ] Identify search intent for the target queries and avoid assigning the same primary intent to unrelated pages.
- [ ] Review English and Arabic keyword opportunities separately; decide which language/query belongs on which page.
- [ ] Review each page's title, meta description, H1/H2 structure, main copy, and search intent.
- [ ] Review service-page content for clarity, specificity, and relevance to the Egyptian market.
- [ ] Review homepage content and positioning against the intended services: web development first, data analytics/BI second, and automation/AI-assisted work as a later offering.
- [ ] Review internal links between the homepage, services, service details, projects, case studies, and Contact.
- [ ] Audit image filenames, alt text, surrounding context, and image relevance.
- [ ] Review duplicate, thin, or overlapping content and decide whether any page needs substantive content improvements.
- [ ] Review broken links and crawl/indexing issues from an SEO perspective.
- [ ] Develop a backlink/authority plan, including relevant Egyptian business directories and potential industry listings.
- [ ] Evaluate backlink sources for relevance and quality; avoid low-quality or manipulative link schemes.
- [ ] Complete Google Search Console follow-up: remaining URL inspection/indexing work, indexing report review, and Search Performance monitoring as data becomes available.
- [ ] Verify live canonical, hreflang, sitemap, robots, and indexability behavior in production.
- [ ] Establish a recurring SEO monitoring routine and record changes/results.

**Important SEO constraints**
- Preserve all existing English SEO behavior while extending the Arabic implementation.
- Keep exactly the 13 approved locale pairs.
- Do not create `/ar/privacy` or `/ar/terms`.
- Do not add `x-default` unless the owner explicitly changes the approved decision.
- Do not force language redirects based on IP or browser language.
- Coordinate before any teammate change to route resolution, metadata, prerendering, sitemap, Structured Data, or robots.

### B. Performance & Loading — owner: Adham

- [ ] Capture a repeatable Lighthouse baseline for key pages and relevant mobile/desktop conditions.
- [ ] Review Core Web Vitals: LCP, INP, and CLS.
- [ ] Identify the actual causes of slow loading or poor metrics before changing code.
- [ ] Analyze the JavaScript bundle and the existing chunk-size warning (the current build has reported a minified chunk above 500 kB).
- [ ] Consider code splitting only where measurements show a meaningful benefit.
- [ ] Review image dimensions, formats, compression, responsive delivery, and lazy-loading behavior.
- [ ] Review font loading, font payloads, and layout shifts.
- [ ] Measure the cost of animations and interactive components; preserve reduced-motion behavior.
- [ ] Review loading states and perceived loading experience.
- [ ] Re-test after each focused optimization and record before/after measurements.
- [ ] Verify important performance results on production after an approved deployment.

**Boundary:** The teammate may report a functional defect or a visible loading issue, but should not independently run a performance optimization project or modify performance-sensitive code/configuration without Adham's approval.

---

## 4. Teammate's remaining work

### A. UX & Conversion Optimization

- [ ] Review the full user journey from landing on the homepage to understanding services and contacting Solvixy.
- [ ] Check whether the primary calls to action are clear, consistent, and easy to find.
- [ ] Review navigation labels, menu behavior, footer navigation, and page-to-page journeys.
- [ ] Review the Contact and project-discovery flows for confusing steps or unnecessary friction.
- [ ] Test the Contact form's required and optional fields, validation messages, and WhatsApp handoff.
- [ ] Confirm that the prepared WhatsApp message is understandable and preserves the selected service and supplied details.
- [ ] Review empty, invalid, success/transition, and keyboard interaction states where applicable.
- [ ] Check that important information is not hidden behind unclear interactions.
- [ ] Record specific usability problems with the page, reproduction steps, and suggested focused fix.

**Do not change SEO copy, keyword targeting, metadata, or SEO page structure as part of UX work without coordinating with Adham.**

### B. Responsive Design & Cross-Browser Testing

- [ ] Test the homepage and all important page types at mobile, tablet, and desktop widths.
- [ ] Test English LTR and Arabic RTL layouts separately.
- [ ] Check navigation, menus, buttons, cards, forms, dialogs/lightboxes, and footer behavior at narrow widths.
- [ ] Look for horizontal overflow, clipped content, overlapping elements, awkward line breaks, and unreadable text.
- [ ] Check that logos, icons, screenshots, charts, and other visual assets are not incorrectly mirrored in RTL.
- [ ] Test the site in current major browsers available to the team (at minimum Chrome and Edge; include Firefox and Safari where available).
- [ ] Check touch targets and touch interactions on a real mobile device where possible.
- [ ] Record browser/device, viewport, route, reproduction steps, and screenshots for each issue.
- [ ] Re-test fixes at the original failing viewport and at a nearby viewport.

**Boundary:** This is responsive and functional QA, not a Lighthouse/Core Web Vitals or loading-optimization task.

### C. Accessibility

- [ ] Navigate the site using only the keyboard.
- [ ] Verify visible focus indicators and a logical focus order.
- [ ] Check skip/navigation behavior and Escape handling for menus, dialogs, and lightboxes.
- [ ] Check semantic heading order and landmark structure.
- [ ] Check accessible names and labels for buttons, links, form controls, and icon-only controls.
- [ ] Check form instructions, required-field indication, validation feedback, and error announcements.
- [ ] Review color contrast in both light and dark themes.
- [ ] Check text resizing and zoom without loss of content or functionality.
- [ ] Verify meaningful alternative text for content images and empty alt text for decorative images; coordinate image-SEO decisions with Adham.
- [ ] Verify reduced-motion preferences are respected.
- [ ] Check document language and direction on English and Arabic routes.
- [ ] Use an accessibility checker as a supplement, not as a replacement for manual keyboard and screen-reader checks.
- [ ] Record issues with route, affected element, impact, and reproduction steps.

### D. Security & Privacy Review

- [ ] Review the Contact form and WhatsApp handoff to confirm what data is collected and where it goes.
- [ ] Confirm the site does not imply that form submissions are stored on a Solvixy backend when they are only prepared for WhatsApp.
- [ ] Review external links and whether they need safe target/rel handling.
- [ ] Review third-party scripts, embeds, and external resource usage.
- [ ] Check for accidental exposure of secrets, tokens, private endpoints, or sensitive local files in the repository.
- [ ] Review form input handling and client-side validation without assuming client-side validation is a security boundary.
- [ ] Review Privacy and Terms wording for consistency with the actual site behavior; flag legal questions rather than inventing legal assurances.
- [ ] Check repository and deployment configuration for security-sensitive mistakes, but coordinate before changing Cloudflare, Vercel, DNS, or production settings.
- [ ] Record findings and distinguish confirmed vulnerabilities from recommendations or questions.

### E. Content & Brand Trust Review

This is a factual, editorial, and trust review—not keyword research or SEO strategy.

- [ ] Check spelling, grammar, punctuation, and consistency in English and Arabic.
- [ ] Check that Arabic copy reads naturally in professional Modern Standard Arabic, with light Egyptian phrasing in selected calls to action where appropriate.
- [ ] Confirm service descriptions accurately represent Solvixy's current capabilities and do not overstate AI/automation experience.
- [ ] Confirm contact details, social links, email, WhatsApp destination, and company naming are consistent.
- [ ] Confirm no obsolete company name or “Solvixy Solutions” wording appears.
- [ ] Check that no unapproved testimonials, client claims, outcomes, metrics, or technology claims have been introduced.
- [ ] Confirm real client projects remain clearly separate from Concept Work.
- [ ] Confirm concept work is not presented as paid client work.
- [ ] Preserve the Wedding Invitation illustrative RSVP/date details and placeholder WhatsApp disclaimer.
- [ ] Preserve Employees Dashboard figures exactly: 689 employees, $1.4M payroll, 9,441 overtime hours, and 523 unpaid leaves.
- [ ] Preserve Financial Dashboard values, labels, KPI definitions, reporting periods, disclaimers, and known inconsistencies; do not silently recalculate or reconcile them.
- [ ] Preserve the approved About metrics.
- [ ] Check that legal-page wording and language toggles remain consistent with the actual implementation.
- [ ] Review brand consistency across page sections, themes, social/contact touchpoints, and responsive layouts.

### F. Technical Maintenance & Functional QA

- [ ] Review route behavior for all 15 English pages, all 13 Arabic pages, legal pages, and unknown routes.
- [ ] Confirm internal navigation does not lead to unsupported `/ar/privacy` or `/ar/terms` paths.
- [ ] Test the legal pages' internal language toggles and confirm the shared language switcher behavior remains as intended.
- [ ] Test theme switching and persistence where applicable.
- [ ] Test menus, accordions, tabs, carousels, lightboxes, project discovery, and other interactive components.
- [ ] Test browser back/forward navigation and direct loading of nested routes.
- [ ] Check for console errors and failed local assets during functional browser testing.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:source`.
- [ ] Run `npm.cmd run build` when appropriate, then inspect the generated route output.
- [ ] Run `git diff --check` and inspect the complete diff before proposing a commit.
- [ ] Check dependency and package-script consistency; report outdated or unused dependencies before changing them.
- [ ] Review `README.md` and deployment documentation drift. The README contains older claims about hash routes and a Vercel-only workflow, while the current source uses path routes and both `vercel.json` and `wrangler.jsonc` exist.
- [ ] Confirm the active hosting/deployment provider with Adham before changing deployment documentation or configuration.
- [ ] Review the seasonal-content build warning and confirm expected behavior after the seasonal period. The handoff notes a rebuild after 15 January 2027 may remove seasonal content; verify the actual date logic/output before making changes.
- [ ] Report the existing large JavaScript chunk warning to Adham; do not independently optimize it.
- [ ] Keep `Microsoft/Windows/PowerShell/ModuleAnalysisCache` untouched and out of commits.
- [ ] Do not delete, move, replace, or modify user-provided assets without explicit approval.
- [ ] Do not deploy as part of ordinary QA.

---

## 5. Known open items and cautions

These are known from the current handoff and recent work. Confirm current state before treating any item as still present or resolved.

| Item | Current understanding | Owner |
|---|---|---|
| Arabic footer/contact legal links | Reported fixed; Arabic labels retained and destinations use `/privacy` and `/terms` | Teammate may regression-test |
| Unsupported `/ar/privacy` and `/ar/terms` | Must remain unsupported; references in tests/docs may be intentional, but navigational links must not point there | Teammate |
| Localized sitemap | Current handoff says generated sitemap is English-only | Adham — SEO |
| Structured Data | Current handoff says schema is partial and not localized | Adham — SEO |
| Google Search Console and indexing | Requires ongoing review and production verification | Adham — SEO |
| Live SEO verification | Latest bilingual SEO work has not had complete browser/production verification | Adham — SEO |
| Large JavaScript chunk warning | Build has reported a minified chunk above 500 kB | Adham — Performance |
| Seasonal-content warning | Build reported seasonal content inclusion and suggested rebuilding after 15 January 2027; verify actual behavior | Adham owns performance-related impact; teammate may report functional/content behavior |
| README/deployment drift | README contains older routing/deployment claims; active provider is not established by the handoff | Teammate reviews docs; coordinate with Adham before provider/config changes |
| Browser/responsive/accessibility/security QA | Not established as complete by source/build tests alone | Teammate |
| Production deployment verification | Not established by the current handoff | Coordinate; no deployment without approval |

---

## 6. Suggested execution order

This is a coordination sequence, not permission to change production or another person's files.

1. **Teammate:** create a separate branch and complete an initial non-SEO functional, responsive, accessibility, security, and content-trust audit. Report findings before broad edits.
2. **Adham:** continue SEO and Performance & Loading independently, using the current handoff and preserving the approved route/localization decisions.
3. **Both:** review findings that overlap shared components or files before implementation.
4. **Teammate:** implement approved non-SEO fixes in small, focused changes and validate them.
5. **Adham:** review any changes that could affect SEO or performance before merge.
6. **Both:** inspect the complete final diff, run the relevant checks, and agree on release readiness.
7. **Adham/project owner:** explicitly approve any commit, merge, production configuration change, or deployment.

---

## 7. Reporting format for each issue

For every issue found, record:

- **Area:** UX / Responsive / Accessibility / Security / Content / Functional QA / SEO / Performance.
- **Route:** exact URL or route.
- **Environment:** browser, device, operating system, and viewport where relevant.
- **Status:** confirmed bug / improvement suggestion / needs investigation.
- **Steps to reproduce:** concise numbered steps.
- **Expected behavior:**
- **Actual behavior:**
- **Evidence:** screenshot, console error, test output, or measurement where relevant.
- **Suggested scope:** smallest reasonable fix.
- **Owner:** Adham / teammate / shared.
- **Validation after fix:** how the issue was re-tested.

Do not label a suggestion as a bug unless the current behavior demonstrably violates an expected requirement.

---

## 8. Release-readiness checklist

- [ ] All approved non-SEO fixes have been reviewed by the teammate and tested.
- [ ] Adham has reviewed all SEO changes, sitemap, Structured Data, Search Console implications, and production SEO behavior.
- [ ] Adham has reviewed Performance & Loading measurements and any performance-sensitive changes.
- [ ] All 13 approved English/Arabic route pairs remain intact.
- [ ] Privacy and Terms remain English-URL-only, with their existing internal language toggles.
- [ ] Arabic footer and Contact privacy links point to `/privacy` and `/terms` as appropriate.
- [ ] Client Projects and Concept Work remain clearly separated.
- [ ] Project metrics, disclaimers, About metrics, and approved brand assets remain unchanged.
- [ ] Functional, responsive, keyboard, accessibility, and security checks have evidence; source/build tests alone are not treated as proof of these checks.
- [ ] Typecheck, source tests, build, and diff checks pass as appropriate.
- [ ] Generated output has been inspected after the final build.
- [ ] No unrelated files, local caches, secrets, or user assets are included in the change.
- [ ] The active deployment provider and release plan have been confirmed.
- [ ] Explicit approval has been obtained before commit, push, merge, or deployment.

---

## 9. Core project safeguards

The following constraints remain mandatory:

- Preserve the exact Solvixy brand identity and existing user-provided assets.
- Preserve all existing English routes and English SEO behavior unless Adham explicitly authorizes a change.
- Keep exactly the 13 approved English/Arabic route pairs.
- Do not create `/ar/privacy` or `/ar/terms`.
- Preserve legal-page internal language toggles.
- Do not invent testimonials, results, metrics, clients, deliverables, or technical claims.
- Keep Client Projects separate from Concept Work.
- Preserve all project disclaimers and dashboard values exactly.
- Do not modify About metrics without approval.
- Do not delete or modify the `Microsoft/` local cache as part of cleanup.
- Never use destructive Git cleanup to make the worktree appear clean.
- Never deploy or change production settings without explicit approval.

For repository-specific architecture, scripts, route definitions, and the detailed implementation baseline, refer to `PROJECT_HANDOFF.md`. For coding-agent safeguards and ownership boundaries, refer to `AGENTS.md`.
