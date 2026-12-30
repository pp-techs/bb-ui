# Contributing

## Set up

```bash
vp install
vp run dev      # the example app, with the package sources live
vp check        # format, lint, type check
vp run build    # package and example app
```

Needs Node 24 and the Vite+ CLI (`vp`). The package builds with `vp pack` (tsdown): one `.mjs` and one `.d.mts` per component in `dist/`.

## Layout

```
packages/ui/src/components   one file per component
packages/ui/src/lib          cn, clipboard
packages/ui/src/icons        every free Hugeicon (generated), our names for some, and the icons we draw ourselves
packages/ui/src/hooks        use-mobile
packages/ui/src/styles       globals.css: tokens, fonts, Tailwind setup
apps/example                 every component and block, running
docs/                        this documentation; docs/design is the capture of the Figma file
skills/bb-ui                 the agent skill
patches/                     a patch to @shadcn/react, bundled into the build
```

## Change a component

1. Edit the file in `packages/ui/src/components`. Import other components of the package with **relative paths** (`./button`), not `@pp-techs/bb-ui/...`: the build rewrites nothing.
2. Keep every user-facing text out of the component. Screen-reader and tooltip texts come from `useUiLabels()`; add a key to `ui-labels.tsx` if you need a new one.
3. Use theme tokens and `rounded-*`, never fixed colours or radii ([ui-guidelines.md](ui-guidelines.md)).
4. Update the component's page in `apps/example/src/pages/components` so the new state or variant can be seen and tried, in light and dark.
5. If the change shows in an app, add a changeset: `vp run changeset`. Breaking changes (a renamed prop, a removed part) are `major`, new props and components `minor`, fixes `patch`.
6. `vp check` and `vp run build` must pass.

## Add a component

Use the shadcn CLI so the structure stays standard, then adapt it:

```bash
cd packages/ui
pnpm dlx shadcn@latest add <name>
```

The CLI writes into `src/components` (`components.json`, style `base-rhea`). Then: switch its imports to relative paths and its icons to `../icons`, bring borders, corners and focus in line with [ui-guidelines.md](ui-guidelines.md#surfaces), format with `vp check --fix`, check [shadcn-differences.md](shadcn-differences.md) in case you overwrote a customised component, add its page in the example app, an entry in the right group of `apps/example/src/nav.ts` and a small picture in `component-previews.tsx`, and add a changeset.

Components that are not from shadcn (chat blocks) follow the same shape: parts named `Parent` + `Part`, `data-slot` on every part, `className` merged with `cn`, props spread last.

## Change the theme

The Figma file "BB UI" is the source: change the variable there first, then the code. `docs/design/` holds the last capture: `design-map.md` says which Figma name is which code name, `tokens.dtcg.json` the values, `design-kit.md` the anatomy (not committed: it is a dump of the whole file). All three are written by the `/djp-figma:figma-ds-map` skill.

- A base colour (`blue/600`): refresh `tokens.dtcg.json`, then `vp run build-tokens` rewrites `src/styles/tokens.generated.css`.
- An icon: see [Icons](#icons).
- What a colour is for: edit the variables in `src/styles/globals.css`. Light and dark change together: check contrast of every changed `*-foreground` in both. A change to the default theme restyles every product, so it is a `minor` or `major` change with a clear changeset.

### Icons

The icons are the whole free set of Hugeicons (`@hugeicons/core-free-icons`, MIT), in `hugeicons.generated.ts` under the names it has there. `index.tsx` adds our own names and drawings, which win over the same name in the set. Never copy one from Hugeicons Pro: it has another license.

- **Use one:** import it by its Hugeicons name; there is nothing to add.
- **Give one a name of ours,** only if many screens need it: import it and add a `createIcon` line to `index.tsx`. Put its name in a group of `apps/example/src/data/icon-groups.ts`. Look at the drawing, not only the name: `ArrowLeft01` is a chevron and `Lock` a round padlock.
- **The set has none:** draw it in `custom.ts`, from the parts of a neighbour: a 1.5px line, round ends, soft corners. A corner with a tail means a chat bubble, so only the `message` icons have one.
- **Update the package** on purpose (the version is pinned): a new version can redraw icons in every product. Then run `vp run build-icons` and commit the result.
- Add an icon we named or drew to the page Icons of the Figma file, with its lines outlined, so instances keep their fill.

## Upgrading shadcn or Base UI

1. Run `pnpm dlx shadcn@latest add --all --diff` (preview only) and compare with [shadcn-differences.md](shadcn-differences.md); the table lists what to keep.
2. Update the catalog in `pnpm-workspace.yaml`, run `vp install`, `vp check`, `vp run build`, and look through the example app in both modes.
3. If `@shadcn/react` changes, redo the patch in `patches/` (`pnpm patch @shadcn/react`) and check the message scroller.

## Documentation

When behaviour changes, update the page that describes it in the same pull request. Docs say why a rule exists; examples must run in the example app. The agent skill in `skills/bb-ui` repeats the key rules, so update `skills/bb-ui/SKILL.md` when a rule changes. Its `references/` are copies of `components.md`, `theming.md` and `integration-recipes.md`, plus `exports.md`, generated from the component sources: after editing those or any component's exports, run `vp run sync-skill` and commit the result.
