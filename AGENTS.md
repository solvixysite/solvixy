# Repository instructions for coding agents

## Before and during work

- Inspect the current code, repository status, and relevant implementation before editing.
- Read the relevant components, route definitions, tests, and configuration before proposing or making a change.
- Preserve all existing work, including uncommitted changes. Never run `git reset`, `git clean`, checkout/restore commands, or other destructive cleanup against existing work.
- Make small, focused, reversible changes. Avoid broad refactors unless explicitly requested.
- Do not overwrite or recreate a file before inspecting its current contents.
- Do not delete or modify user-provided assets without explicit approval.
- Run relevant tests after code changes and inspect the actual final diff before reporting completion.
- Never commit, push, merge, deploy, or change production settings without explicit user approval.

## Product and content constraints

- Preserve existing English routes, English content, and English SEO behavior unless explicitly authorized to change them.
- Preserve exactly these 13 English/Arabic URL pairs: `/` ↔ `/ar/`; `/about` ↔ `/ar/about`; `/services` ↔ `/ar/services`; `/projects` ↔ `/ar/projects`; `/contact` ↔ `/ar/contact`; `/projects/fluenzy-academy` ↔ `/ar/projects/fluenzy-academy`; `/projects/hallaniyat-island` ↔ `/ar/projects/hallaniyat-island`; `/projects/wedding-invitation` ↔ `/ar/projects/wedding-invitation`; `/projects/employees-dashboard` ↔ `/ar/projects/employees-dashboard`; `/projects/financial-dashboard` ↔ `/ar/projects/financial-dashboard`; `/services/web-development` ↔ `/ar/services/web-development`; `/services/ai-automation` ↔ `/ar/services/ai-automation`; `/services/data-analytics` ↔ `/ar/services/data-analytics`.
- Do not create `/ar/privacy` or `/ar/terms`. Preserve English legal URLs and their existing page-local language toggles. Avoid links to unsupported Arabic legal URLs.
- Preserve approved branding, original assets, existing About metrics, and responsive/motion decisions. Do not mirror logos or charts.
- Do not invent testimonials, results, metrics, clients, deliverables, or technology claims.
- Keep Client Projects separate from Concept Work. Preserve Wedding Invitation's illustrative RSVP/date/placeholder disclaimers.
- Preserve Employees Dashboard values exactly: 689 employees, $1.4M payroll, 9,441 overtime hours, 523 unpaid leaves.
- Preserve Financial Dashboard values, labels, KPI definitions, reporting periods, disclaimers, and known inconsistencies. Do not recalculate or silently reconcile them.

## Ownership boundaries

- The original project owner owns all SEO work, including bilingual SEO decisions, remaining sitemap/Structured Data work, keyword research/mapping, on-page and content strategy, internal linking, image SEO, authority/backlinks, Search Console, indexing, monitoring, and production SEO decisions.
- The original project owner also owns Performance & Loading: Lighthouse/Core Web Vitals, LCP/INP/CLS, bundle/image/font/lazy-loading work, code-splitting decisions, animation performance, and loading experience. Do not start or modify this work without the owner's explicit request.
- Teammate work is limited to assigned non-SEO areas such as UX/conversion, responsive/cross-browser testing, accessibility, security/privacy review, content/brand trust, technical maintenance/QA, and other explicitly assigned tasks. Technical QA may validate behavior/builds/regressions; performance measurements and optimization decisions remain with the original owner.
- Coordinate before changes touching SEO metadata/routing, prerendering, sitemap/Structured Data, or performance-related code/configuration. Do not let parallel work overwrite or conflict silently.
- Do not change Cloudflare, Vercel, or production deployment configuration without approval.

