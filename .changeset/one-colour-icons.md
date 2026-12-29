---
"@pp-techs/bb-ui": minor
---

All 305 icons are now in one colour and come from `@hugeicons/core-free-icons` (MIT), a new dependency, with a 1.5px line instead of 1.75px. The names and the import path are the same, so apps change nothing. Some drawings differ more than others: `loader` is a ring of spokes, `filter` a funnel, `tags` two hanging labels.

Icons are lines now, not filled paths: colour them with `text-*`, not `fill-*`.

The `--icon-accent` token is gone, because icons no longer have a coloured detail. An app can delete its own `[--icon-accent:…]` classes and overrides; leaving them does no harm.
