# @pp-techs/bb-ui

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
