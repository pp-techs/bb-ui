---
"@pp-techs/bb-ui": minor
---

`Slider` is the plain slider of shadcn: a thin track with a white thumb, instead of the pill made for the thinking levels of PP Agent. It takes an array for a range, one thumb for each number (name them with `getAriaLabel`), and `orientation="vertical"`. It shows a focus ring for the keyboard.

It no longer takes `children`: an app that wants tick marks or a pill makes its own.
