---
"@pp-techs/bb-ui": patch
---

The fill of a field, `--input`, is a see-through tint. An app that writes `bg-input/50` or the like should use `bg-input`. A `Select` shows the focus ring only for the keyboard, not while its list is open. `SidebarGroupAction` lines up with its label again in an inset sidebar. A `secondary` button in `AlertAction` takes the colour of the alert: use it instead of `outline`, which is now only for the dashed filters of a list.
