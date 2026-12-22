---
"@pp-techs/bb-ui": minor
---

Add density presets: `data-density="compact" | "default" | "large"` on `<html>` (or any element) scales every spacing utility and text size of the kit. Tailwind's `--spacing` is now `0.25rem * var(--density-spacing)` and text sizes are multiplied by `var(--density-text)`; without the attribute nothing changes.
