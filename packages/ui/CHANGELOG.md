# @pp-techs/bb-ui

## 0.11.1

### Patch Changes

- 23ed9b3: The kit is now published to npm instead of GitHub Packages, so installing it needs no token. Remove `@pp-techs:registry=https://npm.pkg.github.com` from the app's `.npmrc`, and the token step from its CI, then install again so the lockfile points at npm.

## 0.11.0

### Minor Changes

- 33ffe14: `@pp-techs/bb-ui/icons` now has the whole free set of Hugeicons, about 6,100 icons, under the names they have there: `import { AiBrain03Icon } from "@pp-techs/bb-ui/icons"`. A production build still contains only the icons an app imports.
  
  Breaking: the kit's own names for 118 icons are gone (`CheckCircleIcon` is `CheckmarkCircle02Icon`). Rename them with `scripts/rename-icons.mjs`. A type check does not find all: 33 old names, such as `LockIcon` and `GlobeIcon`, still exist but are another drawing. The list is in `docs/migrating-to-0.11.md`.

## 0.10.0

### Minor Changes

- ec37acc: Sizes follow Claude's own app more closely. Buttons, tabs, toggles, menu rows and the value of a `Select` have a weight just above normal (435). An icon in a menu row, the sidebar or an icon button sits in a 20px box and is drawn at 17px (it was 18px without a box); an icon with a `size-*` class of its own is left alone.
  
  Corners share a centre with what they hold in more places: the search field of a `Combobox` popup, 24px buttons (`icon-xs` and those of `InputGroup`, now 6px), the picture of an `Attachment`, and a `NavigationMenu` without a viewport, which now has the 14px corners of a menu.
  
  Rows of menus and of the sidebar start with their icon a little closer to the edge (8px and 6px), and `inset` rows line up with the text of rows that have an icon. A sidebar label lines up with the icons under it. Icons in a `SidebarMenuButton` accept a `size-*` of their own. `NavigationMenu` hovers with `accent`, which also shows on a dark popup.
  
  The text of `Input`, `Textarea` and `Select` starts 12px from the edge, and in light their fill is a little lighter.
- ec37acc: All 305 icons are now in one colour and come from `@hugeicons/core-free-icons` (MIT), a new dependency, with a 1.5px line instead of 1.75px. The names and the import path are the same, so apps change nothing. Some drawings differ more than others: `loader` is a ring of spokes, `filter` a funnel, `tags` two hanging labels.
  
  Icons are lines now, not filled paths: colour them with `text-*`, not `fill-*`.
  
  The `--icon-accent` token is gone, because icons no longer have a coloured detail. An app can delete its own `[--icon-accent:…]` classes and overrides; leaving them does no harm.

## 0.9.0

### Minor Changes

- 5f9536a: A quieter theme. The greys are neutral instead of bluish, and `border`, `secondary`, `accent` and `sidebar-accent` are see-through, so they show on any surface. In dark, the page, cards and menus are now clearly different layers; dialogs, sheets and drawers use `card`. Buttons, tabs, toggles and the name of an `Item` have normal weight. `Tabs`, `ToggleGroup` and `Menubar` share one look: a new `track` colour behind, and the picked item filling it up to 1px. Menu rows are 28px high, and the check of a `Menubar` item is on the right like in `DropdownMenu`. `Switch` is 36px wide, menus have 14px corners and more room, and the backdrop of a dialog no longer blurs the page.
  
  Horizontal `line` tabs are 36px high, start at the left edge and have 20px between labels. Before, `h-9` on such a `TabsList` had no effect, so apps can drop their own height, gap and padding.
  
  Corners have one more step. `rounded-lg` (12px) is for cards, alerts, code and message bubbles, `rounded-xl` is now 14px for menus and popovers, and `rounded-2xl` is 16px for dialogs. They are `--radius` plus 4, 6 and 8px instead of multiples, so a menu and its rows stay parallel when a theme changes `--radius`. An app that writes `rounded-lg` on its own floating layer should use `rounded-xl` there, and `rounded-2xl` where it had `rounded-xl` on a dialog.
  
  Focus is one 1px line. The 3px halo is gone from every control, and an invalid control keeps only its red border.
  
  Controls are smaller: buttons, fields, selects, filled tabs, toggles and the menubar are 28px high (`default` and `sm` alike), `lg` is 36px. `Badge` is 18px high with 11px text (`text-2xs`), icons in menus, the sidebar and icon buttons are 18px, and `text-base` is 15px. The status fills (`destructive-subtle`, `success-subtle`…) are see-through. The line between the rows of an `ItemGroup` starts at the text. New: `<SelectTrigger variant="ghost">`, for the end of a settings row. The list of a `Select` grows to its widest item, so the check never covers the text.
  
  A field that asks for `text-base` to keep iOS from zooming in now needs `text-[16px]`.
  
  An app that puts `bg-accent`, `bg-secondary` or `border-border` over scrolling content should use `bg-muted` or a surface there. The brand blue, the fonts and the component APIs are unchanged.

## 0.8.0

### Minor Changes

- 8de07f3: New icon `RabbitIcon`, for a mode that goes on without asking. The migration notes no longer send it to `FastForwardIcon`.

## 0.7.0

### Minor Changes

- 83a2c72: Eight new icons, for the places where PP Agent had to use one with another meaning: `MessageDashedIcon` (a chat that is not saved), `ListEndIcon` (sent after this), `RotateDeviceIcon`, `ResizeIcon` (the corner that is dragged), `ScalingIcon` (fit to the frame), `FastForwardIcon` (goes on without asking), `FolderKanbanIcon` and `PencilRulerIcon`. The migration notes name them, and say which boxes to check when moving to 0.6.

## 0.6.0

### Minor Changes

- f6971e2: `Slider` is the plain slider of shadcn: a thin track with a white thumb, instead of the pill made for the thinking levels of PP Agent. It takes an array for a range, one thumb for each number (name them with `getAriaLabel`), and `orientation="vertical"`. It shows a focus ring for the keyboard.
  
  It no longer takes `children`: an app that wants tick marks or a pill makes its own.
- f6971e2: The surfaces follow shadcn's "rhea" style, and quiet things are much lighter. Read "From 0.5 to 0.6" in `docs/migrating-to-0.5.md` before updating.
  
  - `secondary`, `muted` and `accent` are one light grey (`gray-100`; the button was `gray-250`), the fill of a field is as light, and the sidebar is `gray-50`. Corners and the blue stay.
  - A `Card` is white with a hairline and a small shadow. Menus, popovers, dialogs, sheets and toasts have the same hairline, which is part of `shadow-md` and `shadow-lg`. New token: `hairline`.
  - **To check in an app:** `bg-card` alone no longer shows a box on the page. Use `Card`, a `border`, or `bg-muted`.
  - An empty `Checkbox` or radio and a `Switch` that is off are a light grey fill without an edge, as in shadcn; they no longer reach 3:1 contrast. The tick is 14px (was 12px). The token `control` stays for apps, the kit does not use it.
  - `Accordion`, `Attachment` and the default `Alert` have a border instead of a fill. The picked item of `Tabs` and `ToggleGroup` has a small shadow.
  - `muted-foreground` is lighter (`gray-550`, new, was `gray-600`): hints, descriptions and placeholders. It still has 4.5:1 on a page and on a field.
  - A control with an error has its red halo all the time, not only when it has the focus.
  - The picked item of `Tabs`, `ToggleGroup` and `Menubar` has 3px around it (was 2px); the controls keep their height.

### Patch Changes

- f6971e2: A `Combobox` that is `disabled` can no longer be typed in, and a disabled `InputGroup`, `Combobox` and `AccordionItem` look disabled. The days inside a range of a `Calendar` have a light fill, and long month names stay on one line. `MessageAvatar` stays round around an icon. The items of a `Select` keep their distance from the edge of the list, also without a `SelectGroup` around them. The text in an `Input`, a `Textarea` and a `QuestionnaireInput` is 16px on a touch screen only (iOS zooms in on less); it was also 16px in a narrow window on a computer.
- f6971e2: The fill of a field, `--input`, is a see-through tint. An app that writes `bg-input/50` or the like should use `bg-input`. A `Select` shows the focus ring only for the keyboard, not while its list is open. `SidebarGroupAction` lines up with its label again in an inset sidebar. A `secondary` button in `AlertAction` takes the colour of the alert: use it instead of `outline`, which is now only for the dashed filters of a list.

## 0.5.0

### Minor Changes

- ef15ace: `AppShellHeader` takes `toggle={false}` for a page without a sidebar. The guidelines say how the pages of a console app are built and which text and button sizes they use, and the example site has a whole console app to copy from.
- cf8aae5: The kit now takes its look from the Figma file "BB UI". Read `docs/migrating-to-0.5.md` before updating: some class names and sizes changed.
  
  - **Theme.** New colours for light and dark with stronger contrast. Layers differ by fill instead of borders: cards, menus, dialogs and toasts have no outline. New tokens: `info`, `link`, `raised`, `control`, `overlay`, `icon-accent`, `ring-soft`, `primary-hover`, `secondary-hover` and `*-subtle` fills. Hover, link and accent colours follow `--primary` and `--ring`.
  - **Breaking: corners.** `rounded-sm/md/lg/xl` are 4, 8, 12 and 16px, `--radius` is 0.5rem and nothing is rounder than `xl`.
  - **Breaking: `Button`.** `size="xs"` is removed (use `sm`), `lg` and `icon-lg` are 40px.
  - **Breaking: `ToggleGroup`** without a `variant` is a filled track with a raised item.
  - **Icons.** `@pp-techs/bb-ui/icons` has 126 PP icons. `lucide-react` is no longer a dependency of the kit.
  - `Alert` gains `info`, `success` and `warning`; `Badge` gains `info`; `data-density="dense"` sets 12px text with normal spacing.
  - Focus is a thin border with a soft halo. Empty checkboxes, radios and switches that are off reach 3:1 contrast. The indeterminate checkbox is filled. The cancel buttons of dialogs are `secondary`, and the footer's own close button comes before the main action.
  - An inset sidebar (`AppShell`) has one 8px padding instead of two, so rows are 16px wider and the folded sidebar is 48px. Carousel, questionnaire and the current page of a pagination use `secondary`. `Slider` is drawn correctly right to left.
- 35f4a1f: `@pp-techs/bb-ui/icons` now has 296 icons, 170 of them new: text formatting, files and folders, table editing, status, devices, money and everyday places. Every `lucide-react` icon the PP apps import now has a PP icon; `docs/migrating-to-0.5.md` lists the ones whose name differs.

## 0.4.1

### Patch Changes

- a26284a: Fix `ContextMenuSubTrigger` having no gap between its icon and label: items with a submenu (e.g. "Sort by", "View") looked cramped next to plain `ContextMenuItem`s. It now uses `gap-2` like the other menu items.

## 0.4.0

### Minor Changes

- 1217cc9: Add density presets: `data-density="compact" | "default" | "large"` on `<html>` (or any element) scales every spacing utility and text size of the kit. Tailwind's `--spacing` is now `0.25rem * var(--density-spacing)` and text sizes are multiplied by `var(--density-text)`; without the attribute nothing changes.

## 0.3.0

### Minor Changes

- 36e8bd5: Add `app-shell` (`AppShell`, `AppShellSidebar`, `AppShellMain`, `AppShellHeader`, `AppShellHeaderActions`, `AppShellContent`) and `page-header` (`PageHeader`, `PageHeaderBack`), the shared compact frame and page title for PP console apps. Add `--success` and `--warning` theme tokens with `success` and `warning` Badge variants.
- 36e8bd5: `recharts` becomes an optional peer dependency (`^3`): apps that use `components/chart` add it themselves, so the app and the kit share one copy (two copies left charts blank). `ComboboxClear` is exported and named by a new `clear` UI label; the chevron in `ComboboxInput` no longer takes a Tab stop of its own.

## 0.2.1

### Patch Changes

- 7b445e4: Fix `Item` rows that are links or buttons inside an `ItemGroup`: they lost their horizontal padding, so the hover background hugged the icon and the text. Static rows keep the flush hairline look.

## 0.2.0

### Minor Changes

- 47f2c92: Add the remaining shadcn components: `accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `breadcrumb`, `button-group`, `card`, `carousel`, `chart`, `combobox`, `context-menu`, `direction`, `drawer`, `input-otp`, `menubar`, `native-select`, `navigation-menu`, `pagination`, `progress`, `questionnaire`, `resizable` and `table`. `UiLabels` gains the keys `previous`, `next`, `skip`, `submit`, `previousSlide`, `nextSlide`, `goToPreviousPage`, `goToNextPage`, `morePages` and `more`; an app that passes a complete `labels` object to `UiLabelsProvider` must add them.

## 0.1.0

### Minor Changes

- First release: shadcn components on Base UI, the PP theme and the chat blocks.
