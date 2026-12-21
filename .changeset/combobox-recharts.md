---
"@pp-techs/bb-ui": minor
---

`recharts` becomes an optional peer dependency (`^3`): apps that use `components/chart` add it themselves, so the app and the kit share one copy (two copies left charts blank). `ComboboxClear` is exported and named by a new `clear` UI label; the chevron in `ComboboxInput` no longer takes a Tab stop of its own.
