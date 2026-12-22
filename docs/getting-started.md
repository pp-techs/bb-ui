# Getting started

Needs React 19, Tailwind CSS 4 and a bundler that handles CSS imports (Vite is the tested one).

## 1. Let the package manager read the registry

The kit is on GitHub Packages. Even though it is public, GitHub asks for a token to install it.

In the app's `.npmrc` (committed):

```ini
@pp-techs:registry=https://npm.pkg.github.com
```

In your own `~/.npmrc` (never committed), the token itself. pnpm does not expand `${VARIABLES}` in this line, so write the value:

```ini
//npm.pkg.github.com/:_authToken=<token>
```

The token is a personal access token with `read:packages`, or the output of `gh auth token` (`gh auth refresh -s read:packages` first, then `echo "//npm.pkg.github.com/:_authToken=$(gh auth token)" >> ~/.npmrc`).

Other package managers: Yarn 2+ reads `npmScopes` in `.yarnrc.yml` (`npmRegistryServer: "https://npm.pkg.github.com"`, `npmAuthToken: "${GITHUB_TOKEN}"`) and Bun reads `[install.scopes]` in `bunfig.toml` (`"@pp-techs" = { token = "$GITHUB_TOKEN", url = "https://npm.pkg.github.com/" }`). GitHub Actions jobs do the same with their own token; see [integration-recipes.md](integration-recipes.md#github-actions).

If your pnpm has a release-age guard (`minimumReleaseAge`), exempt the scope so a fresh release installs: `minimumReleaseAgeExclude: ["@pp-techs/*"]`.

## 2. Install

```bash
vp add @pp-techs/bb-ui        # or: pnpm add / npm install / yarn add / bun add
vp add -D tailwindcss @tailwindcss/vite   # skip what the app already has
```

React, React DOM and Tailwind are peer dependencies. Icons come from `lucide-react`, which the kit depends on; install it yourself if the app imports icons too.

## 3. Load the theme

In the app's main CSS file, once:

```css
@import "@pp-techs/bb-ui/globals.css";
```

This brings Tailwind, `tw-animate-css`, the design tokens (light and `.dark`), the fonts (Geist, Geist Mono, Source Serif 4) and a rule that makes Tailwind see the classes the components use. The app's own files are found by Tailwind as usual. If the app keeps class names in files outside its source folder, add an `@source` for them.

Optional: `data-density="compact"` or `"large"` on `<html>` makes the whole kit denser or roomier ([theming.md](theming.md#density)).

## 4. Use a component

```tsx
import { Button } from "@pp-techs/bb-ui/components/button";

export function Save() {
  return <Button>Save</Button>;
}
```

Import from `@pp-techs/bb-ui/components/<name>`, one file per component. There is no barrel file, so unused components cost nothing. Helpers: `@pp-techs/bb-ui/lib/utils` (`cn`), `@pp-techs/bb-ui/lib/clipboard`, `@pp-techs/bb-ui/hooks/use-mobile`.

## 5. Add the providers the components expect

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

## 6. Check it works

Render a `Button`, a `Dialog` and a `Select`, then toggle dark mode. If a component shows no style, the usual cause is a missing `@import "@pp-techs/bb-ui/globals.css"` or Tailwind not running on that CSS file. If install fails with 401, step 1 is incomplete. More in [integration-recipes.md](integration-recipes.md#troubleshooting).

## 7. Give your coding agent the skill (optional)

The `bb-ui` skill teaches Claude Code, Codex, Cursor and other agents to use the kit and its rules. Install it with the `skills` CLI:

```bash
npx skills add pp-techs/bb-ui --skill bb-ui                       # this project
npx skills add pp-techs/bb-ui --skill bb-ui --global              # all projects
npx skills add pp-techs/bb-ui --skill bb-ui --agent claude-code   # one agent
```

Or copy the folder: `npx degit pp-techs/bb-ui/skills/bb-ui .claude/skills/bb-ui`. Update it with `npx skills update` when you upgrade the package. The web demo's Guide section has the same steps.

## Where to go next

[components.md](components.md) to find parts, [ui-guidelines.md](ui-guidelines.md) before building screens, [theming.md](theming.md) to change the look.
