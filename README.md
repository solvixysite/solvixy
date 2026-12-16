# SOLVIXY V5 — Studio visual redesign

Static corporate website migrated from V3 to React 19, TypeScript, Vite and the real `framer-motion` React package. The original brand assets and English website language are preserved. V5 introduces a redesigned editorial hero, three interactive illustrative product demos, original service artwork, and coordinated Framer Motion transitions. All displayed dashboard metrics are illustrative, not company results. No server, database, API keys, or backend are needed.

## Local development

Use Node.js 22 LTS (minimum 20.19) and run:

```sh
npm install
npm run test:source
npm run build
npm run dev
```

`npm run preview` serves the built `dist` directory after a successful build. The project uses hash routes to support static hosting. The eleven existing V3 routes, three service categories and eighteen practical examples are retained. The removed team content has not been restored. Dark/light theme preference is stored locally; project discovery transfers a draft to the contact page. The contact form validates and copies a brief locally; it does not send or save submissions. Social links use the supplied URLs.

## Vercel

Official repository: `solvixysite/solvixy`. Put the **contents** of this folder at repository root on a new branch, not inside a nested folder. Do not delete `.git` or unrelated files. Run the local build, review the diff and open a pull request before merging to `main`. Existing `index.html` must be replaced together with the other project files, never by itself.

Set the framework preset to **Vite**, root directory `.`, install command `npm install`, build command `npm run build`, output directory `dist`. The included `vercel.json` declares these settings. Set Node.js 22 in Vercel project settings. Confirm the build in a preview deployment before production. No environment variables are required. Existing production URL can remain unchanged if the existing project stays linked to the same repository. The legacy noindex/nofollow setting is retained; remove it when the site is approved for search indexing.

## Code organization

- `src/App.tsx`: routing, header, theme, scroll progress and page transitions.
- `src/Pages.tsx`: React page and section components migrated from V3.
- `src/StudioHero.tsx`: redesigned hero, interactive studio demos, service artwork and spring transitions.
- `src/Interactive.tsx`: service expansion, discovery, contact, FAQ and process animation.
- `src/data.ts`: service catalog, use cases, FAQs, stages and social links.
- `src/styles.css`: responsive brand design system.
- `public/`: original brand assets extracted from V3.
- `scripts/check-source.mjs`: static content and routing regression checks.

## Verification and limitations

Source regression checks and syntax transpilation with the locally available TypeScript compiler passed. npm registry DNS was unavailable in the creation environment; dependency installation, full type checking, production Vite build and browser tests of React/Motion are NOT verified. A separate single-file HTML design preview was tested in Chromium: all three demo tabs, theme switch, service route navigation and 390px layout (no horizontal overflow); no JavaScript errors were observed in these checks. This preview uses native CSS/Web Animations for the new hero, not React rendering. No lockfile was generated: run `npm install` in a connected environment and commit the resulting package-lock.json after build verification. GitHub currently reports read-only permission on the official repository; this migration has not been committed or deployed. The current live site remains unchanged.
