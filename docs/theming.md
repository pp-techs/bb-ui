# Theming

All colour, shape and type decisions are CSS variables in `@pp-techs/bb-ui/globals.css`. Components read them through Tailwind's theme (`bg-background`, `text-muted-foreground`, `rounded-xl`, `font-sans`…), so changing a variable restyles every component.

## The default theme

One theme ships, with a light and a `.dark` variant. Its source is the Figma file "BB UI": a variable there has the same name and value here, and [design/design-map.md](design/design-map.md) lists the pairs. Change the design first, then the code ([contributing.md](contributing.md#change-the-theme)). It is a barely cool grey with a blue primary (`#0573b1`) as the one colour that stands out.

There are two layers. Base colours (`--blue-600`, `--gray-200`…) are generated from Figma into `tokens.generated.css`. The tokens below say what a colour is for and point at them. Components, and apps, use only the second layer.

Colour tokens (each also has a `-foreground` text colour where it is a surface):

| Token                                                                   | Used for                                                                                             |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `background` / `foreground`                                             | The page and its text.                                                                               |
| `card`                                                                  | A surface on the page: white, with a `hairline` and a small shadow. Dialogs, sheets and drawers too. |
| `popover`                                                               | Floating layers: menus, popovers, toasts. Dialogs, sheets and drawers use `card`.                    |
| `primary`, `primary-hover`                                              | The main action.                                                                                     |
| `secondary`, `secondary-hover`                                          | Quiet buttons and chat bubbles.                                                                      |
| `muted`, `muted-foreground`                                             | Quiet areas and table heads; secondary text.                                                         |
| `track`                                                                 | What tabs, toggle groups and the menubar sit in: see-through, darker than `muted`.                   |
| `raised`                                                                | The picked item in such a track.                                                                     |
| `accent`                                                                | Hover and selected rows in menus and lists.                                                          |
| `input`                                                                 | The fill of a field: a light, see-through grey that works on any surface.                            |
| `hairline`                                                              | The edge of a card; part of `shadow-md` and `shadow-lg`, so every floating layer has it.             |
| `control`                                                               | The edge of an app's own control that must stand out (3:1). The kit's do not use it.                 |
| `destructive`, `success`, `warning`, `info`                             | Statuses, as text and icons.                                                                         |
| `destructive-subtle`, `success-subtle`, `warning-subtle`, `info-subtle` | The fill behind a status.                                                                            |
| `link`, `icon-accent`                                                   | Links; the coloured detail of PP icons.                                                              |
| `border`                                                                | Hairlines between rows.                                                                              |
| `ring`, `ring-soft`                                                     | The thin focus line; `ring-soft` is not used by the kit any more.                                    |
| `overlay`                                                               | What dims the page behind a dialog.                                                                  |
| `chart-1` … `chart-5`                                                   | Data colours.                                                                                        |
| `sidebar` and `sidebar-*`                                               | The sidebar's own surface, text, accent, border and ring.                                            |

`primary-hover`, `link`, `icon-accent` and the sidebar's primary follow `--primary`; `ring-soft` and the sidebar's ring follow `--ring`. A brand that changes those two (and `--primary-foreground`) gets the rest.

## Radius

`--radius` is the corner of a button or field (default `0.5rem`). The others follow it: `rounded-sm` is half (4px, kbd), `rounded-md` the same (8px, controls and rows), `rounded-lg` 4px more (12px, cards), `rounded-xl` 6px more (14px, menus and popovers), `rounded-2xl` 8px more (16px, dialogs), and nothing is rounder than `2xl`. A menu has 6px around its rows, so its corner and theirs share a centre at any `--radius`. `--radius-inner` (7px, 1px less than `--radius`) is for an item inside a track with 1px of padding. One number rounds the whole kit: `0` gives square corners.

## Fonts and text size

| Variable              | Default                 | Controls                                           |
| --------------------- | ----------------------- | -------------------------------------------------- |
| `--app-font-sans`     | Geist Variable          | `font-sans`: the interface                         |
| `--app-font-mono`     | Geist Mono Variable     | `font-mono`: code                                  |
| `--app-font-response` | Source Serif 4 Variable | `font-response`: long reading text such as replies |
| `--font-scale`        | `1`                     | Every Tailwind text size is multiplied by it       |
| `--transcript-width`  | `48rem`                 | `max-w-transcript`: the width of a conversation    |

Set them on `:root` (or on `<html>` from JavaScript, which is how an app can offer "bigger text").

## Density

Four presets change the whole kit at once: `data-density="dense"`, `"compact"`, `"default"` (the same as none) or `"large"`, set on `<html>`. `dense` keeps the spacing and makes the text one step smaller, for screens full of rows such as a file manager.

| `data-density`      | Spacing | Text                 | A default button       |
| ------------------- | ------- | -------------------- | ---------------------- |
| `dense`             | 1×      | 12px instead of 14px | 28px high, 12px text   |
| `compact`           | 0.875×  | 0.9375×              | 24px high, 13px text   |
| `default` (or none) | 1×      | 1×                   | 28px high, 14px text   |
| `large`             | 1.125×  | 1.0625×              | ~32px high, ~15px text |

```ts
document.documentElement.dataset.density = "compact"; // "dense" | "default" | "large"
```

How it works: Tailwind's `--spacing` is `0.25rem * var(--density-spacing)` and every text size is also multiplied by `var(--density-text)`, so every spacing utility (`h-9`, `px-3`, `gap-2`, `size-4`) and every `text-*` follows. `--font-scale` (the person's text size) still applies on top, so a density preset and a "bigger text" setting combine. Sizes in `rem` that are not on the spacing scale (sidebar width, `max-w-*` containers, `--radius`) stay as they are.

- Set it on any element to change only that region (a dense data table). Menus, popovers, dialogs and toasts render at the end of `<body>`, so they follow the density on `<html>`, not the region's.
- Want other steps? Set `--density-spacing` and `--density-text` yourself, on `:root` or a `[data-density="…"]` selector of your own.
- The kit sets the variables, not the picker: the app keeps the person's choice (localStorage, account settings) and writes the attribute before the first render so the page does not jump. The example app shows two pickers on one shared state: `components/density-toggle.tsx` in the header and the Density field of the Settings block (`lib/use-density.ts`).

## Dark mode

Dark mode is the `.dark` class on an ancestor, usually `<html>` (`@custom-variant dark (&:is(.dark *))`). Use `dark:` utilities in app code as usual. Toggle it with `next-themes` (see [getting-started.md](getting-started.md#5-add-the-providers-the-components-expect)).

## Making your own theme

Override the variables after the import. Anything you leave out keeps the default.

```css
@import "@pp-techs/bb-ui/globals.css";

:root {
  --primary: oklch(0.55 0.2 150);
  --primary-foreground: oklch(0.985 0 0);
  --ring: oklch(0.55 0.2 150);
  --radius: 0.75rem;
}

.dark {
  --primary: oklch(0.7 0.17 150);
  --ring: oklch(0.7 0.17 150);
}
```

Rules that keep it readable:

- Change `primary` and `ring` together; the focus ring and the main button should agree.
- Keep text on a surface at 4.5:1 contrast (3:1 for large text and icons). Check every `*-foreground` you change, in both modes.
- Dark `secondary` is deliberately a lifted grey, not near-white, because chat bubbles and filled controls use it.
- Do not edit the package's CSS or components in an app. If the default has to change for everyone, change it in this repository ([contributing.md](contributing.md)).

## Switching themes at run time

The kit has the variables, not the picker. To offer several themes, set the variables from JavaScript on `<html>` (inline style) and clear them to go back to the default. pp-agent does exactly this for its colour presets (a chosen preset sets `--background`, `--primary`, `--radius`, … as inline styles, over light or dark), with the preset list, a preview and the corner-rounding slider living in the app, not in this package.

**Not in the package yet:** a `ThemeProvider` with colour presets, the preset list (pp-agent uses the tweakcn collection), a preview component, or display settings (font, text size, width) with persistence. Until they move here, an app that wants them copies the approach from pp-agent: `apps/web/src/components/theme-provider.tsx`, `lib/theme-presets.ts`, `lib/display-settings.ts`.

## App-provided hooks

Some components adapt to mobile keyboards and notches when the app defines these. Without them nothing breaks, the fallbacks apply.

| Hook                                                   | Meaning                                                                                |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `--keyboard-height` (default `0`)                      | How much of the page the on-screen keyboard covers; dialogs and sidebar move up by it. |
| `--safe-bottom`                                        | Bottom safe-area inset, for sheets and panes that reach the screen edge.               |
| `data-keyboard-motion` on `:root` + `.keyboard-motion` | Turns on the transition that follows the keyboard.                                     |
| `data-keyboard="open"` on `:root`                      | Lets the command palette sit at the top while the keyboard is open.                    |
