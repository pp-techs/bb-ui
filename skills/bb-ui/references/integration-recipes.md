<!-- Copied from docs/integration-recipes.md by scripts/sync-skill.mjs; edit the original. -->

# Integration recipes

## Vite (React)

Nothing special beyond getting-started.md: `@tailwindcss/vite` and `@vitejs/plugin-react`, then the CSS import. The kit ships ES modules (`.mjs`) with type declarations, and Vite bundles only the components you import.

`recharts` is an optional peer dependency: an app that imports `components/chart` adds `recharts` (`^3`) itself, so the app and the kit share one copy. Two copies leave charts blank.

## Electron and Capacitor (pp-agent)

The renderer is a Vite app, so the kit is bundled into its build output and the installer does not need the package at run time.

- The Content Security Policy must allow the fonts the CSS loads: `font-src 'self' data:` (the Geist and Source Serif files are bundled as assets).
- Define `--keyboard-height` and `--safe-bottom` on the phone build, and set `data-keyboard-motion` on `:root`, so dialogs and the sidebar follow the on-screen keyboard (theming.md).
- The microphone, clipboard and similar browser APIs used by blocks need a secure context; this is the app's concern, not the kit's.

## Opening dialogs and sheets from code (better-modal)

[`@buiducnhat/better-modal`](https://github.com/buiducnhat/better-modal) is a small headless modal manager (React 19, Zustand 5). It is not a dependency of the kit: add it in the app when handlers need to ask a question and wait for the answer (`if (await confirm.show(...))`) instead of keeping `open` state next to every dialog.

```bash
pnpm add @buiducnhat/better-modal zustand
```

Put `<ModalContainer />` once inside the providers (below `UiLabelsProvider` and `TooltipProvider`, so modals get the same labels and tooltips), then register each modal with `createModal(id, Component)`. The component receives its props plus `modal`; bind `modal.visible` to the kit's `open`:

```tsx
import { createModal } from "@buiducnhat/better-modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@pp-techs/bb-ui/components/alert-dialog";

type ConfirmProps = { title: string; description: string; action: string };

export const confirm = createModal<ConfirmProps, boolean>(
  "confirm",
  ({ modal, title, description, action }) => (
    <AlertDialog open={modal.visible} onOpenChange={(open) => !open && modal.resolve(false)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => modal.resolve(true)}>
            {action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
);

// anywhere, also outside React:
if (await confirm.show({ title: "Delete project?", description: "…", action: "Delete project" })) {
  await deleteProject();
}
```

Rules that keep it working with the kit:

- **Dismissal.** `modal.hide()` rejects the pending `show()` with `ModalCancelledError`. In a confirm, call `modal.resolve(false)` from `onOpenChange` so callers get a plain `false`. In a form sheet, call `modal.hide()` and have the caller `try`/`catch` and ignore `ModalCancelledError` (see `apps/example/src/modals.tsx`).
- **Closing.** `resolve`, `reject` and `hide` only flip `visible` to `false`; the component stays mounted, so the exit animation plays. Keep `open={modal.visible}` on the root and do not render the modal conditionally.
- **Form state.** The modal component stays mounted between uses, so `useState` in it keeps the last draft. Put the form in a child rendered inside `DialogContent` / `SheetContent`: that content unmounts on close, so the child starts fresh each time.
- **One at a time per id.** Calling `show()` again before the first settles rejects the first. Do not stack modals (ui-guidelines.md).
- **Texts and buttons** follow the same rules as any dialog: verbs on buttons, a title, and `variant="ghost"` close buttons.

The "Modals from code" block in the example app runs a confirm dialog and a rename sheet this way.

## Tests (Vitest)

Components render in `jsdom`/`happy-dom` without extra setup. Two things to know:

- Base UI portals (dialogs, menus, popovers) render into `document.body`; query with `screen`, not the container.
- Tooltips and hover cards open after a delay; use fake timers or `userEvent` with the delay.

## Server rendering and Next.js

The built files do not keep the `"use client"` directive (the bundler drops it). In a framework with server components, import the components from a file that starts with `"use client"`. The tested setup is a client-rendered Vite app.

## Monorepo

Install once in the app that renders UI. Library packages that only use the kit's types or `cn` can depend on it as a `peerDependency` so there is one copy of React and of the kit.

## GitHub Actions

Jobs that install dependencies need to read the package. The workflow job needs the `packages: read` permission. pnpm does not expand `${NODE_AUTH_TOKEN}` in `.npmrc`, so write the token into a user config file outside the checkout and point pnpm at it:

```yaml
- name: Allow reading @pp-techs packages
  env:
    NPM_TOKEN: ${{ github.token }}
  run: |
    file="$RUNNER_TEMP/pp-techs.npmrc"
    echo "//npm.pkg.github.com/:_authToken=$NPM_TOKEN" > "$file"
    chmod 600 "$file"
    echo "NPM_CONFIG_USERCONFIG=$file" >> "$GITHUB_ENV"
```

Keep the token out of the repository: a file inside the checkout can be committed by a later step (a release or "version" job, for instance). pp-agent has this as a composite action, `.github/actions/npm-auth`. If the job's token cannot read the package (a private repository in another organisation), use a secret holding a personal access token with `read:packages` instead of `github.token`.

## Troubleshooting

| Symptom                                     | Cause and fix                                                                                         |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `401 Unauthorized` when installing          | No token for `npm.pkg.github.com`. Add it to `~/.npmrc` (a literal value, not `${VAR}`).              |
| `404` for `@pp-techs/bb-ui`                 | The `@pp-techs:registry=` line is missing from the app's `.npmrc`, so pnpm asks npmjs.com.            |
| Install says the version is too new         | `minimumReleaseAge` guard. Add `minimumReleaseAgeExclude: ["@pp-techs/*"]`.                           |
| Components render unstyled                  | The CSS import is missing, or Tailwind does not process that CSS file.                                |
| A class used by a component is missing      | The kit's `@source` could not find the built files; check `node_modules/@pp-techs/bb-ui/dist` exists. |
| Two copies of React / "Invalid hook call"   | The app and the kit resolve different React. Dedupe with `resolve.dedupe: ["react", "react-dom"]`.    |
| Dialog or menu appears behind other content | A parent creates a stacking context with a high `z-index`; the kit portals at `z-50`.                 |
| Charts render empty                         | Two copies of `recharts`, or none. Add `recharts@^3` to the app; the kit only names it as a peer.     |
| Fonts do not load in a packaged app         | CSP `font-src` blocks them; allow `'self' data:`.                                                     |
