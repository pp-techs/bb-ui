# bb-ui documentation

`@pp-techs/bb-ui` is the PP Techs UI kit: [shadcn](https://ui.shadcn.com) components on [Base UI](https://base-ui.com) (style `base-rhea`), one default theme with light and dark, and chat blocks for agent products.

| Read this                                        | When                                                                        |
| ------------------------------------------------ | --------------------------------------------------------------------------- |
| [getting-started.md](getting-started.md)         | Installing the kit in an app, step by step, and checking that it works.     |
| [theming.md](theming.md)                         | Colours, radius, fonts, dark mode, making your own theme, what is not here. |
| [components.md](components.md)                   | Finding the component for a job, and its parts.                             |
| [ui-guidelines.md](ui-guidelines.md)             | Rules for screens built with the kit: buttons, forms, dialogs, copy, a11y.  |
| [integration-recipes.md](integration-recipes.md) | Vite, Electron, Capacitor, better-modal, tests, CI, install problems.       |
| [migrating-to-0.5.md](migrating-to-0.5.md)       | Updating an app from 0.4 or 0.5: corners, button sizes, icons, surfaces.    |
| [migrating-to-0.11.md](migrating-to-0.11.md)     | Updating an app to 0.11: the icons have the names of Hugeicons.             |
| [contributing.md](contributing.md)               | Changing or adding a component in this repository.                          |
| [shadcn-differences.md](shadcn-differences.md)   | What differs from stock shadcn; check it before re-adding a component.      |
| [releasing.md](releasing.md)                     | Publishing a version and letting a repository install it.                   |

The example app (`vp run dev`, published at https://pp-techs.github.io/bb-ui/) shows every component and block running, in light and dark, and its Guide section covers installation, setup, the agent skill and theming. When in doubt about how something looks or composes, open it there first.

Coding agents: the skill in [`skills/bb-ui`](../skills/bb-ui/SKILL.md) carries the same integration steps and UI rules in a form an agent loads on demand.
