# @pp-techs/bb-ui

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
