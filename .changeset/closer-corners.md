---
"@pp-techs/bb-ui": minor
---

Sizes follow Claude's own app more closely. Buttons, tabs, toggles, menu rows and the value of a `Select` have a weight just above normal (435). An icon in a menu row, the sidebar or an icon button sits in a 20px box and is drawn at 17px (it was 18px without a box); an icon with a `size-*` class of its own is left alone.

Corners share a centre with what they hold in more places: the search field of a `Combobox` popup, 24px buttons (`icon-xs` and those of `InputGroup`, now 6px), the picture of an `Attachment`, and a `NavigationMenu` without a viewport, which now has the 14px corners of a menu.

Rows of menus and of the sidebar start with their icon a little closer to the edge (8px and 6px), and `inset` rows line up with the text of rows that have an icon. A sidebar label lines up with the icons under it. Icons in a `SidebarMenuButton` accept a `size-*` of their own. `NavigationMenu` hovers with `accent`, which also shows on a dark popup.

The text of `Input`, `Textarea` and `Select` starts 12px from the edge, and in light their fill is a little lighter.
