# Winter Icons

All seasonal icons live in `src/winter-icons/` as standalone SVG files and are exported through `src/winter-icons/index.tsx` as `winterIcons`.

## Replacing an icon
1. Keep the same file name (e.g. `tree.svg`, `gift.svg`).
2. Use `viewBox="0 0 24 24"`, `currentColor` (or CSS variables), and no `<script>` or external references.
3. Keep each SVG under 12 KB.

## Adding a new role
1. Add `<role>.svg` in `src/winter-icons/`.
2. Import it with `?raw` in `src/winter-icons/index.tsx` and add it to `winterIcons`.
3. Document its license in `src/winter-icons/LICENSES.md`.
