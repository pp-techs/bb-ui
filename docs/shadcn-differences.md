# Differences from stock shadcn

Check this before re-adding a component with the shadcn CLI, which overwrites these changes, and when upgrading shadcn.

## Changed

| Component                                                                                                       | Change                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| all                                                                                                             | Look and tokens follow the Figma file "BB UI": filled surfaces without borders, `rounded-sm/md/lg/xl` as 4/8/12/16px, a thin focus border with a soft halo, PP icons instead of lucide. |
| `alert`, `badge`                                                                                                | Extra status variants (`info`, `success`, `warning`).                                                                                                                                   |
| `toggle-group`                                                                                                  | Without a `variant` it is one filled track with a raised item.                                                                                                                          |
| `button`                                                                                                        | No `xs`; `lg` is 40px. `ghost` has no background until hover.                                                                                                                           |
| `dialog`, `sheet`                                                                                               | Corner close button is `ghost` with no background class. `DialogContent` follows the on-screen keyboard (`keyboard-motion`), keeps clear of the safe area, and takes `closeLabel`.      |
| `dropdown-menu`                                                                                                 | As wide as its widest item (8rem to 20rem, at least its trigger) and takes `anchor`.                                                                                                    |
| `slider`                                                                                                        | Single value; `children` render inside the track (tick marks); takes `aria-label`.                                                                                                      |
| `item`                                                                                                          | `ItemGroup` marks its items as `listitem` and draws outline items as one hairline list. Rows that are links or buttons keep their padding so the hover background has room.             |
| `field`                                                                                                         | `min-w-0` on the field group.                                                                                                                                                           |
| `spinner`, `sidebar`, `code-block`, `message-scroller`, `carousel`, `pagination`, `breadcrumb`, `questionnaire` | Texts come from `useUiLabels()` instead of fixed English.                                                                                                                               |
| all                                                                                                             | Imports between components are relative; formatting is the repository's (oxfmt, width 100).                                                                                             |

## Added from the registry, unchanged

`accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `breadcrumb`, `button-group`, `card`, `carousel`, `chart`, `combobox`, `context-menu`, `direction`, `drawer`, `input-otp`, `menubar`, `native-select`, `navigation-menu`, `pagination`, `progress`, `questionnaire`, `resizable`, `table`: stock shadcn apart from relative imports, formatting and the label change in the table above. Not added: `form` (react-hook-form wrapper, `field` covers it) and `toast` (replaced by `sonner`).

## Our own copies

`message`, `bubble`, `trace`, `attachment`, `marker`, `message-scroller`, `code-block` also exist in the shadcn registry now; these files were written here and are not synced with it, so compare with `shadcn add <name> --diff` before replacing one. `ui-labels` is only in this kit.

## Build-time difference

`questionnaire` also uses `@shadcn/react` (unpatched, bundled the same way). `message-scroller` uses `@shadcn/react/message-scroller`, which carries a patch (`patches/@shadcn__react@0.3.1.patch`). The build bundles the patched code into the package, so apps need no patch of their own and must not depend on `@shadcn/react` for it.
