---
name: bb-ui
description: How to install, theme and build screens with @pp-techs/bb-ui, the PP Techs UI kit (shadcn components on Base UI, the PP theme, chat and agent blocks). Use this whenever a task touches a repository that depends on @pp-techs/bb-ui, or the user wants to add the PP UI kit to an app, build or restyle a screen, form, dialog, sheet, button, list, empty state or chat view, change the theme, colours, radius or dark mode, translate component texts, or asks which component to use, even if they only say "use our shadcn components", "the PP design system" or "bb-ui". Also use it when reviewing UI code for kit conventions (close buttons, button variants, theme tokens, form fields, accessibility).
---

# bb-ui

`@pp-techs/bb-ui` is the shared UI kit of PP Techs products: shadcn components on Base UI (style `base-rhea`), one theme with light and dark, and chat blocks for agent apps. Products look the same because they all build with it, so the job is to use the kit as it is and to resist hand-rolled look-alikes.

Read `references/components.md` to choose a component, `references/exports.md` for the exact part names of each one (the kit has no `form`, `toast` or barrel file: if a name is not listed there, it does not exist), `references/theming.md` before touching colours, radius, fonts or dark mode, and `references/integration-recipes.md` for Vite, Electron, opening dialogs from code with `@buiducnhat/better-modal` (`await confirm.show()`), tests, CI and install errors. Everything below is enough for most tasks.

## Decide first

- **Is the app already using the kit?** Look for `@pp-techs/bb-ui` in `package.json` and `@import "@pp-techs/bb-ui/globals.css"` in the main CSS. If yes, skip to "Build screens". If not, integrate it (next section).
- **Does the kit have it?** Check `references/components.md` first. Compose from kit parts before writing markup; a bare `<button>` or hand-styled `div` modal is almost always a miss.
- **Is the app moving to a newer kit?** Read the releases of `pp-techs/bb-ui` on GitHub and its `docs/migrating-to-0.5.md`, which covers 0.5 and 0.6, and `docs/migrating-to-0.11.md` for the icon names (none is inside the installed package). Search the app for what it names before you change anything.
- **Is the change really about the kit?** A new variant, a changed default or a missing component belongs in the `pp-techs/bb-ui` repository, not in the app. Do not copy a component file into the app to edit it: the copy drifts and the next kit release does not reach it. Tell the user what to change upstream.

## Integrate the kit into an app

Needs React 19, Tailwind CSS 4, Vite (the tested bundler).

1. **Registry.** Commit `@pp-techs:registry=https://npm.pkg.github.com` in the app's `.npmrc`. Installing needs a token even though the package is public: the developer puts `//npm.pkg.github.com/:_authToken=<token>` in `~/.npmrc` (`gh auth token` or a PAT with `read:packages`). Write the literal token there: pnpm does not expand `${VARS}` in that line. Never put a token in a file that is committed. Do not edit the user's `~/.npmrc` yourself; tell them the line to add.
2. **pnpm release-age guard.** If `pnpm-workspace.yaml` sets `minimumReleaseAge`, add `minimumReleaseAgeExclude: ["@pp-techs/*"]`, or a fresh release will not install.
3. **Install.** `@pp-techs/bb-ui` pinned to a real range such as `^0.6.0` (not `latest`; take the newest from the GitHub package page if you can see it), plus `tailwindcss` and `@tailwindcss/vite` if missing, and `recharts@^3` if the app uses `components/chart` (an optional peer). Use the repository's package manager (`vp add` in Vite+ repos, otherwise pnpm).
4. **Theme.** In the main CSS file: `@import "@pp-techs/bb-ui/globals.css";` once. It brings Tailwind, tokens, fonts and the class scanning for the components.
5. **Providers** at the app root: `ThemeProvider` from `next-themes` with `attribute="class"`, `defaultTheme="system"`, `enableSystem` (dark mode is the `.dark` class), then `TooltipProvider` and `<Toaster />` from `@pp-techs/bb-ui/components/sonner` inside it.
6. **Use it.** Import each component from its own path: `import { Button } from "@pp-techs/bb-ui/components/button"`. There is no barrel file. Helpers: `@pp-techs/bb-ui/lib/utils` (`cn`), `hooks/use-mobile`.
7. **CI.** A workflow that installs dependencies needs the `packages: read` permission and a token the package manager can read. pnpm needs the literal token in a user config file outside the checkout (`NPM_CONFIG_USERCONFIG` pointing at a file under `$RUNNER_TEMP`), because a token written into the repository's `.npmrc` can be committed by a later step. `references/integration-recipes.md` has the snippet and a troubleshooting table.
8. **Verify.** Run the repo's check and build, then render a `Button`, a `Dialog` and toggle dark mode. Unstyled components mean the CSS import is missing or Tailwind does not process that file; `401` on install means step 1; `404` means the registry line is missing.

## Build screens

Follow these. Each has a reason; when a case is not covered, apply the reason.

**App shell and pages**

- Console apps (Cloud Console, PP Base, PP Finance, AI Router) are framed by `AppShell` from `components/app-shell`: `AppShellSidebar` (inset, folds to icons) with the sidebar parts inside, then `AppShellMain` > `AppShellHeader` (3rem top bar with the toggle; breadcrumb as children, `AppShellHeaderActions` at the end) > `AppShellContent` (the only scrolling area, `max-w-6xl`, `width="wide"|"full"` for big tables). Do not hand-roll a `SidebarProvider` + `SidebarInset` + header: that is how apps drifted apart.
- Every page starts with `PageHeader` from `components/page-header` (`title`, `description`, `actions`, `meta`, `leading`, `back={<PageHeaderBack render={<Link to="…" />}>…</PageHeaderBack>}`). It is compact by design (`text-base` title); never restyle it bigger.
- Five kinds of page: list (toolbar, table and range on the page itself, no `Card`), record (back link, status in `meta`, line tabs, cards), form and settings (one column of cards, `max-w-3xl`, from the left edge, each title inside its `CardHeader`), overview (up to four numbers, then what waits). The example site has all five to copy: `apps/example/src/frames/console`.
- Text: `text-2xl font-medium` for a key number, `text-base font-medium` for the title of a page, card, dialog or section, `text-sm font-medium` for labels and headings inside a card, `text-sm` to read and for the name of a row, `text-xs` for second lines and hints. Nothing else: no `text-lg`, `text-xl`, `font-semibold`, `font-bold`.
- Controls are 28px high: `default` and `sm` alike, fields and selects too; `icon` and `icon-sm` are 28px squares, `icon-xs` 24px. `lg` (36px) only for the one button of a sign-in page. A choice at the end of a settings row is `<SelectTrigger variant="ghost">`.
- Statuses: `Badge` `variant="success" | "warning" | "destructive" | "secondary"`, and `text-success` / `text-warning` for text. Never `emerald-*` or `amber-*`.

**Buttons**

- One filled `default` button per view: it is the next step we want. Quiet actions: `secondary`; buttons that open a list: `ghost` with a chevron; filters of a list: `outline` with `className="border-dashed"` and a `PlusSignCircleIcon` in front, no chevron; nothing else is `outline`. The button of an `Alert` is `secondary` in `AlertAction`, where it takes the colour of the alert. Toolbars, icon buttons and close buttons: `ghost`. Data-losing actions: `destructive`, behind a confirm dialog.
- Never add background classes to a button (`bg-secondary`, `bg-muted`, `bg-red-500`). The variant carries colour, hover and dark mode; a one-off class breaks the theme the day it changes. No variant fits: ask for one in the kit.
- Icon-only buttons: `size="icon-sm"` (or `icon`), an `aria-label` or `sr-only` text, and a `Tooltip` if the icon is not obvious.
- **Close buttons** (X in a dialog, sheet or banner): `<Button variant="ghost" size="icon-sm">`, no background. `DialogContent` and `SheetContent` already render one; write your own only for banners and custom panels.
- Compose with `render`, not `asChild`: `<DialogTrigger render={<Button variant="secondary" />}>Open</DialogTrigger>`.

**Dialogs and sheets**

- Dialog interrupts (a decision, a short form); sheet keeps the page visible (details, longer forms); a page is a page. Never stack dialogs.
- Always include `DialogTitle`/`SheetTitle` (`sr-only` if the design hides it): it names the dialog for screen readers.
- Footer: main action right, cancel to its left, verbs that say the outcome ("Delete project", not "OK"). Hide the corner close (`showCloseButton={false}`) only for confirmations with an explicit cancel.

**Forms**

- `Field` + `FieldLabel` + control + `FieldDescription` + `FieldError`: it links label, hint and error for assistive tech. Every control has a visible label; placeholders are examples. An error is `aria-invalid` on the control plus `data-invalid` on the `Field`; the red border come by themselves.
- `InputGroup` for a control with an icon, unit or button inside; `Switch` for settings that apply at once, `Checkbox` for choices submitted later, `RadioGroup` for 2-5 exclusive options, `Select` for more, `Command` for many, `Slider` for a rough number or, with an array, a range (no `children`, no tick marks).
- Validate on submit and blur, not on each keystroke; the error says how to fix it.

**Lists, empty, loading, feedback**

- Rows of things: `Item` inside `ItemGroup`. No data: `Empty` with what is missing and the action that fixes it. Known layout loading: `Skeleton`; unknown wait: `Spinner`; not both.
- Result of an action just taken: toast (`toast()` from `sonner`), one sentence. A state that stays: `Alert`. Never colour alone: add an icon or words.

**Styling**

- An app's main CSS is the kit import plus brand colours at most. Do not override surfaces (`--background`, `--card`, `--sidebar`), sizes or `[data-slot=…]` internals in an app; a change every app needs goes in the kit.

- Theme tokens only: `bg-card`, `text-muted-foreground`, `border-border`. Never hex or palette colours (`text-gray-500`): they ignore dark mode and custom themes.
- The page, cards and floating layers are white; `Card`, menus, dialogs and toasts bring their own hairline and shadow, so never add a border to them. `bg-card` alone does not show a box: a box of your own is `border`, or `bg-muted` for a quiet area (whole, not `/50`: a share of it cannot be seen). `bg-input`, `bg-accent`, `bg-secondary` and `border-border` are already see-through: never `bg-input/50`, and use `bg-muted` or a surface where content scrolls underneath. Icons: `@pp-techs/bb-ui/icons` has every free Hugeicon under the name it has there (`AiBrain03Icon`, `CheckmarkCircle02Icon`); never install an icon package.
- `rounded-*` utilities, never `rounded-[10px]`: `sm` kbd, `md` controls and rows, `lg` cards and alerts, `xl` menus and popovers, `2xl` dialogs. They scale with `--radius`. Text sizes from the Tailwind scale (they follow `--font-scale`), no `px` font sizes. Spacing on the scale (`gap-2/3/4/6`, `p-4/6`), never `h-[38px]`: the scale follows the density preset.
- Keyboard works everywhere and the focus ring stays. Base UI components already handle focus trapping and arrow keys; do not rebuild them from `div`s. Contrast 4.5:1 text, 3:1 large text and icons. `text-muted-foreground` sits just above 4.5:1: never lighten it with `/70` or `opacity-*`. Leave the text size of fields alone (14px, 16px on touch screens).

**Texts**

- Plain language for non-developers, sentence case, no full stops on buttons. The texts the kit renders itself (close, copy, loading, toggle sidebar…) are English by default; in an app with translations wrap it once in `UiLabelsProvider` (`components/ui-labels`) with `{ ...defaultUiLabels, close: t("…") }`. Never hard-code user-facing strings in the app either if the app has i18n.

## Theme and dark mode (short)

All colour, radius and font choices are CSS variables from `globals.css`. To restyle, override them after the import (`:root {}` and `.dark {}`), in `oklch`; change `--primary`, `--primary-foreground` and `--ring` together (hover, link and accent colours follow); keep contrast in both modes. `--radius` rounds the whole kit. Density: `data-density="compact" | "default" | "large"` on `<html>` scales all spacing and text (the app stores the choice and sets the attribute). The kit has the variables but **no colour theme picker or presets yet**: for several themes, set the variables on `<html>` from JavaScript (pp-agent's `theme-provider.tsx` and `theme-presets.ts` show how). Details: `references/theming.md`.

## Review checklist for UI changes

When reviewing or finishing a UI change, scan for: a hand-rolled shell or page title instead of `AppShell`/`PageHeader`; theme or `[data-slot]` overrides in the app CSS; bare `<button>`/`<input>`/modal markup; `bg-*` on buttons; `bg-card` used as a box; `outline` buttons that are not dashed filters; hex or palette colours; fixed radii or px font sizes; icon buttons without a name; dialogs without a title; forms without `Field`/labels; a blank area instead of `Empty`; a component file copied into the app; hard-coded strings where the app has i18n; light mode only (check dark too).

## Pitfalls

- Imports must be per component path; `@pp-techs/bb-ui` alone has no entry.
- Tailwind class names built by string concatenation are not found by the scanner; write whole class names.
- Components portal to `document.body`; in tests query with `screen`.
- Server components: the built files drop `"use client"`; import from a client file.
