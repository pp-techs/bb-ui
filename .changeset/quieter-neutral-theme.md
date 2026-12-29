---
"@pp-techs/bb-ui": minor
---

A quieter theme. The greys are neutral instead of bluish, and `border`, `secondary`, `accent` and `sidebar-accent` are see-through, so they show on any surface. In dark, the page, cards and menus are now clearly different layers; dialogs, sheets and drawers use `card`. Buttons, tabs, toggles and the name of an `Item` have normal weight. `Tabs`, `ToggleGroup` and `Menubar` share one look: a new `track` colour behind, and the picked item filling it up to 1px. Menu rows are 28px high, and the check of a `Menubar` item is on the right like in `DropdownMenu`. `Switch` is 36px wide, menus have 14px corners and more room, and the backdrop of a dialog no longer blurs the page.

Horizontal `line` tabs are 36px high, start at the left edge and have 20px between labels. Before, `h-9` on such a `TabsList` had no effect, so apps can drop their own height, gap and padding.

Corners have one more step. `rounded-lg` (12px) is for cards, alerts, code and message bubbles, `rounded-xl` is now 14px for menus and popovers, and `rounded-2xl` is 16px for dialogs. They are `--radius` plus 4, 6 and 8px instead of multiples, so a menu and its rows stay parallel when a theme changes `--radius`. An app that writes `rounded-lg` on its own floating layer should use `rounded-xl` there, and `rounded-2xl` where it had `rounded-xl` on a dialog.

Focus is one 1px line. The 3px halo is gone from every control, and an invalid control keeps only its red border.

Controls are smaller: buttons, fields, selects, filled tabs, toggles and the menubar are 28px high (`default` and `sm` alike), `lg` is 36px. `Badge` is 18px high with 11px text (`text-2xs`), icons in menus, the sidebar and icon buttons are 18px, and `text-base` is 15px. The status fills (`destructive-subtle`, `success-subtle`…) are see-through. The line between the rows of an `ItemGroup` starts at the text. New: `<SelectTrigger variant="ghost">`, for the end of a settings row. The list of a `Select` grows to its widest item, so the check never covers the text.

A field that asks for `text-base` to keep iOS from zooming in now needs `text-[16px]`.

An app that puts `bg-accent`, `bg-secondary` or `border-border` over scrolling content should use `bg-muted` or a surface there. The brand blue, the fonts and the component APIs are unchanged.
