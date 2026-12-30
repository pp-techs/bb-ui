# bb-ui

PP Techs UI kit, published as `@pp-techs/bb-ui` (npm). `packages/ui` is the package, `apps/example` shows every component and block. Read `docs/contributing.md` before changing a component and `docs/ui-guidelines.md` for the UI rules; `skills/bb-ui/SKILL.md` repeats them for consumers.

# Using Vite+, the Unified Toolchain for the Web

This project uses Vite+ (`vp`). Run `vp help` for commands; docs are at `node_modules/vite-plus/docs`.

- `vp install` after pulling; `vp check` to format, lint and type check; `vp run <script>` for `package.json` scripts (`vp run dev`, `vp run build`).
- `vp pack` builds the package (tsdown). Import from `vite-plus`, never add `vite`, `vitest` or `tsx` directly.

## Rules

- When files change, check whether a `.changeset` is needed: any change a consumer of the package can notice.
- Close buttons on dialogs and sheets are `variant="ghost"` with no `bg-*` classes.
- Files in `packages/ui/src` import each other with relative paths.
- When a rule or behaviour changes, update the matching page in `docs/` and `skills/bb-ui/SKILL.md` in the same change.
