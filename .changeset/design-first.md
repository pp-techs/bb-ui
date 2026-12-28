---
"@pp-techs/bb-ui": minor
---

The kit now takes its look from the Figma file "BB UI". Read `docs/migrating-to-0.5.md` before updating: some class names and sizes changed.

- **Theme.** New colours for light and dark with stronger contrast. Layers differ by fill instead of borders: cards, menus, dialogs and toasts have no outline. New tokens: `info`, `link`, `raised`, `control`, `overlay`, `icon-accent`, `ring-soft`, `primary-hover`, `secondary-hover` and `*-subtle` fills. Hover, link and accent colours follow `--primary` and `--ring`.
- **Breaking: corners.** `rounded-sm/md/lg/xl` are 4, 8, 12 and 16px, `--radius` is 0.5rem and nothing is rounder than `xl`.
- **Breaking: `Button`.** `size="xs"` is removed (use `sm`), `lg` and `icon-lg` are 40px.
- **Breaking: `ToggleGroup`** without a `variant` is a filled track with a raised item.
- **Icons.** `@pp-techs/bb-ui/icons` has 126 PP icons. `lucide-react` is no longer a dependency of the kit.
- `Alert` gains `info`, `success` and `warning`; `Badge` gains `info`; `data-density="dense"` sets 12px text with normal spacing.
- Focus is a thin border with a soft halo. Empty checkboxes, radios and switches that are off reach 3:1 contrast. The indeterminate checkbox is filled. The cancel buttons of dialogs are `secondary`, and the footer's own close button comes before the main action.
- An inset sidebar (`AppShell`) has one 8px padding instead of two, so rows are 16px wider and the folded sidebar is 48px. Carousel, questionnaire and the current page of a pagination use `secondary`. `Slider` is drawn correctly right to left.
