---
"@pp-techs/bb-ui": patch
---

Fix `ContextMenuSubTrigger` having no gap between its icon and label: items with a submenu (e.g. "Sort by", "View") looked cramped next to plain `ContextMenuItem`s. It now uses `gap-2` like the other menu items.
