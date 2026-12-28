---
"@pp-techs/bb-ui": minor
---

The surfaces follow shadcn's "rhea" style, and quiet things are much lighter. Read "From 0.5 to 0.6" in `docs/migrating-to-0.5.md` before updating.

- `secondary`, `muted` and `accent` are one light grey (`gray-100`; the button was `gray-250`), the fill of a field is as light, and the sidebar is `gray-50`. Corners and the blue stay.
- A `Card` is white with a hairline and a small shadow. Menus, popovers, dialogs, sheets and toasts have the same hairline, which is part of `shadow-md` and `shadow-lg`. New token: `hairline`.
- **To check in an app:** `bg-card` alone no longer shows a box on the page. Use `Card`, a `border`, or `bg-muted`.
- An empty `Checkbox` or radio and a `Switch` that is off are a light grey fill without an edge, as in shadcn; they no longer reach 3:1 contrast. The tick is 14px (was 12px). The token `control` stays for apps, the kit does not use it.
- `Accordion`, `Attachment` and the default `Alert` have a border instead of a fill. The picked item of `Tabs` and `ToggleGroup` has a small shadow.
- `muted-foreground` is lighter (`gray-550`, new, was `gray-600`): hints, descriptions and placeholders. It still has 4.5:1 on a page and on a field.
- A control with an error has its red halo all the time, not only when it has the focus.
- The picked item of `Tabs`, `ToggleGroup` and `Menubar` has 3px around it (was 2px); the controls keep their height.
