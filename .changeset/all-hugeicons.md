---
"@pp-techs/bb-ui": minor
---

`@pp-techs/bb-ui/icons` now has the whole free set of Hugeicons, about 6,100 icons, under the names they have there: `import { AiBrain03Icon } from "@pp-techs/bb-ui/icons"`. A production build still contains only the icons an app imports.

Breaking: the kit's own names for 118 icons are gone (`CheckCircleIcon` is `CheckmarkCircle02Icon`). Rename them with `scripts/rename-icons.mjs`. A type check does not find all: 33 old names, such as `LockIcon` and `GlobeIcon`, still exist but are another drawing. The list is in `docs/migrating-to-0.11.md`.
