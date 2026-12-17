---
"@pp-techs/bb-ui": patch
---

Fix `Item` rows that are links or buttons inside an `ItemGroup`: they lost their horizontal padding, so the hover background hugged the icon and the text. Static rows keep the flush hairline look.
