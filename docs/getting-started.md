# Getting started

Needs React 19, Tailwind CSS 4 and a bundler that handles CSS imports (Vite is the tested one).

## 1. Install

The kit is public on npm, so it needs no token and no `.npmrc`. If the app still has the line `@pp-techs:registry=https://npm.pkg.github.com` from an older version of the kit, remove it.

```bash
vp add @pp-techs/bb-ui        # or: pnpm add / npm install / yarn add / bun add
vp add -D tailwindcss @tailwindcss/vite   # skip what the app already has
```

If your pnpm has a release-age guard (`minimumReleaseAge`), exempt the scope so a fresh release installs: `minimumReleaseAgeExclude: ["@pp-techs/*"]`.

React, React DOM and Tailwind are peer dependencies. Icons come with the kit: `@pp-techs/bb-ui/icons`.

## 2. Load the theme

In the app's main CSS file, once:

```css
@import "@pp-techs/bb-ui/globals.css";
```

This brings Tailwind, `tw-animate-css`, the design tokens (light and `.dark`), the fonts (Geist, Geist Mono, Source Serif 4) and a rule that makes Tailwind see the classes the components use. The app's own files are found by Tailwind as usual. If the app keeps class names in files outside its source folder, add an `@source` for them.

Optional: `data-density="dense"`, `"compact"` or `"large"` on `<html>` makes the whole kit denser or roomier ([theming.md](theming.md#density)).

## 3. Use a component

```tsx
import { Button } from "@pp-techs/bb-ui/components/button";

export function Save() {
  return <Button>Save</Button>;
}
```

Import from `@pp-techs/bb-ui/components/<name>`, one file per component. There is no barrel file, so unused components cost nothing. Helpers: `@pp-techs/bb-ui/lib/utils` (`cn`), `@pp-techs/bb-ui/lib/clipboard`, `@pp-techs/bb-ui/hooks/use-mobile`.

## 4. Add the providers the components expect

At the root of the app:

```tsx
import { ThemeProvider } from "next-themes";
import { Toaster } from "@pp-techs/bb-ui/components/sonner";
import { TooltipProvider } from "@pp-techs/bb-ui/components/tooltip";

<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
  <TooltipProvider>
    <App />
    <Toaster />
  </TooltipProvider>
</ThemeProvider>;
```

- Dark mode is the `.dark` class on `<html>`. `next-themes` (a dependency of the kit) sets it from the person's choice or the system; any code that toggles the class works.
- `TooltipProvider` is optional: it sets the delay shared by all tooltips (400 ms by default).
- `Toaster` renders toasts; call `toast(...)` from `sonner` anywhere.
- `UiLabelsProvider` is optional; see [ui-guidelines.md](ui-guidelines.md#texts-and-translation).

## 5. Check it works

Render a `Button`, a `Dialog` and a `Select`, then toggle dark mode. If a component shows no style, the usual cause is a missing `@import "@pp-techs/bb-ui/globals.css"` or Tailwind not running on that CSS file. If install fails with 401 or 404, an old `@pp-techs:registry` line is still in an `.npmrc` (step 1). More in [integration-recipes.md](integration-recipes.md#troubleshooting).

## 6. Give your coding agent the skill (optional)

The `bb-ui` skill teaches Claude Code, Codex, Cursor and other agents to use the kit and its rules. Install it with the `skills` CLI:

```bash
npx skills add pp-techs/bb-ui --skill bb-ui                       # this project
npx skills add pp-techs/bb-ui --skill bb-ui --global              # all projects
npx skills add pp-techs/bb-ui --skill bb-ui --agent claude-code   # one agent
```

Or copy the folder: `npx degit pp-techs/bb-ui/skills/bb-ui .claude/skills/bb-ui`. Update it with `npx skills update` when you upgrade the package. The web demo's Guide section has the same steps.

## Where to go next

[components.md](components.md) to find parts, [ui-guidelines.md](ui-guidelines.md) before building screens, [theming.md](theming.md) to change the look.
