# UI guidelines

Rules for screens built with the kit. They exist so that products from different repositories look and behave the same. Each rule says why, so you can judge the cases it does not cover.

## Buttons

- **One main action per view.** `default` is the single thing we want people to do next. Two filled buttons side by side make people stop and read.
- **Quiet actions** use `secondary`. A button that opens a list is `ghost` with a chevron. A **filter** of a list is `outline` with `className="border-dashed"` and a `PlusSignCircleIcon` in front, no chevron: the dashed edge says "add a condition here" and keeps filters apart from actions. Nothing else is `outline`: the button of an `Alert` is `secondary` in `AlertAction`, where it takes the colour of the alert. **Toolbars, icon buttons and close buttons** use `ghost`: they stay out of the way until hovered.
- **Destructive** (`destructive`) is for actions that lose data. Pair it with a confirm dialog; never make it the default focus of that dialog.
- **Never add your own background classes** (`bg-secondary`, `bg-muted`, `bg-red-500`) to a button. The variants already carry the colour and its hover and dark-mode pair; a one-off class breaks the theme the day someone changes it. If no variant fits, ask for a new variant in this repository.
- **Icon-only buttons need a name.** Use `size="icon-sm"` (or `icon`) and an `aria-label` or a `sr-only` text, plus a `Tooltip` when the icon is not obvious.
- **Close buttons** (the X in a dialog, sheet or banner) are `variant="ghost"`, `size="icon-sm"`, with no background. `DialogContent` and `SheetContent` already render one; only write your own for banners and custom panels.
- Show progress inside the button (`Spinner` and `disabled`) rather than moving the layout.

## Dialogs and sheets

- A **dialog** interrupts: use it for a decision or a short form. A **sheet** keeps the page visible: use it for details and longer forms. If the content is a page, make it a page.
- Always give `DialogTitle` / `SheetTitle` (and a description when it helps). They name the dialog for screen readers; hide with `sr-only` if the design has no visible title.
- Footer buttons: the main action on the right, cancel to its left. Name the buttons with verbs that say the outcome ("Delete project", not "OK").
- Hide the corner close button (`showCloseButton={false}`) only when the footer already has an explicit cancel and the dialog is a confirmation.
- To ask a question from inside a handler and wait for the answer, open the dialog from code with better-modal ([integration-recipes.md](integration-recipes.md#opening-dialogs-and-sheets-from-code-better-modal)).
- Do not stack dialogs. If a dialog needs another one, the flow wants a page or a sheet.

## Forms

- Build forms with `Field`: a `FieldLabel`, the control, then `FieldDescription` and `FieldError`. This links the label, hint and error to the control for assistive technology.
- Every control has a visible label. Placeholders are examples, not labels.
- Validate on submit and on blur, not on every keystroke. Put the error under the field, in `FieldError`, and say how to fix it.
- An error is `aria-invalid` on the control and `data-invalid` on its `Field`. The control then draws its red border by itself.
- Leave the text size of a field alone. It is 14px, and 16px on a touch screen because iOS zooms in on anything smaller.
- Use `InputGroup` when a control needs an icon, unit or button inside it; do not position them by hand.
- Prefer the right control to a long explanation: `Switch` for settings that apply at once, `Checkbox` for choices submitted later, `RadioGroup` for 2-5 exclusive options, `Select` for more, `Command` for many, `Slider` for a rough number or a range.

## Lists and empty states

- Rows of things (files, people, settings) are `Item`s inside an `ItemGroup`. It gives the hairline list look and the right accessibility roles. The line starts where the text does, after a picture or an icon. A choice at the end of a settings row is a `SelectTrigger` with `variant="ghost"`; in a form it keeps its fill.
- A view with no data uses `Empty`: say what is missing, then give the action that fixes it. Never leave a blank area.
- Known layout while loading: `Skeleton` in the shape of the content. Unknown wait: `Spinner`. Do not show both.

## Feedback

- Result of an action the person just took: a toast (`sonner`). Keep it to one sentence; errors say what to do next.
- A state that stays (a connection is down, a trial ended): `Alert` in the page, not a toast that disappears.
- A badge marks what needs attention ("Not connected"). Do not label every row that works as it should.
- Never rely on colour alone to say "error" or "success": pair it with an icon or words.

## Surfaces

- The page, cards and floating layers are all white. In dark each layer is a step lighter: page, card and dialog, then menus. What sets a card apart is a hairline (`ring-hairline`) and a small shadow; a menu, dialog or toast gets the hairline with `shadow-md` or `shadow-lg`. `Card` and the layers already have them: do not add a border. A box of your own is `border`, or `bg-muted` when it is a quiet area.
- The greys are neutral. `secondary`, `accent`, `input` and `border` are see-through, so they show on the page, on a card and on a menu alike; `muted` is solid, for quiet areas and anything content scrolls under. Use them as they are, not `bg-input/50`.
- One corner per kind of thing: `rounded-sm` kbd, `rounded-md` controls and rows, `rounded-lg` cards, alerts, code and message bubbles, `rounded-xl` menus and popovers, `rounded-2xl` dialogs. Something nested in a padded box takes the outer corner minus the padding: `rounded-md` rows in a `rounded-xl` box with `p-1.5`, `rounded-md` buttons in a `rounded-2xl` box with `p-2`.
- An empty checkbox or radio and a switch that is off are a light, see-through grey (`bg-foreground/12`) without an edge, so they show on any surface.
- Focus is one thin `ring` line, with no halo around it. In your own controls use `focus-visible:border-ring` when they have a border, else `focus-visible:ring-1 focus-visible:ring-ring`; a filled control (a button, a switch) adds `focus-visible:border-background`, a 1px gap that keeps the line visible on any colour. A control with `aria-invalid` has a red border all the time. The blue ring says where the keyboard is, so a `Select` keeps it, but not while its list is open: the list already shows that.

## Pages of a console app

The example site has a whole console app to copy from: **Blocks › Console app** (`apps/example/src/frames/console`). A console app has five kinds of page:

| Page     | Made of                                                                                                               | Width             |
| -------- | --------------------------------------------------------------------------------------------------------------------- | ----------------- |
| List     | `PageHeader`; then, `gap-3` apart, a toolbar, the `Table` and its range. They sit on the page itself, not in a `Card` | `default`, `wide` |
| Record   | `PageHeader` with `back`, `leading` and the status in `meta`; line `Tabs`; then cards                                 | `default`         |
| Form     | `PageHeader` with `back`; one column of cards; the buttons at the end, main action last                               | `max-w-3xl`       |
| Settings | One `Card` per subject with its title in `CardHeader`, not above the card                                             | `max-w-3xl`       |
| Overview | Up to four numbers, then what waits for the person, then the rest                                                     | `default`         |

- Narrow pages start at the left edge like every other page; do not centre them, or the title jumps when people change pages.
- Tabs of a page are `variant="line"`: 36px high, 20px apart, the first label on the edge of the page. A filter inside a page is the filled variant, 28px high. Do not set a height, gap or padding on either.
- Blocks of a page are `gap-6` apart (`AppShellContent` does it), a heading and what it names `gap-3`, cards in a grid `gap-4` or `gap-6`.
- The toolbar of a list: search (`InputGroup`, `w-72`), filters (`outline` with `border-dashed`, a `PlusSignCircleIcon`, or a `Calendar04Icon` for dates, and a `Badge` with what is chosen), then "Clear filters" once something is set.

**Text.** Five steps and two weights (normal and `font-medium`) cover a whole app. No `text-lg`, `text-xl`, `font-semibold` or `font-bold`, and no size of your own:

| For                                                   | Classes                              |
| ----------------------------------------------------- | ------------------------------------ |
| A key number                                          | `text-2xl font-medium tabular-nums`  |
| Title of a page, card, dialog, empty state or section | `font-heading text-base font-medium` |
| Heading inside a card, label, table head              | `text-sm font-medium`                |
| Everything people read, buttons, tabs, name of a row  | `text-sm`                            |
| Second line of a row, hint under a number, range      | `text-xs`                            |

**Button size.** `default` and `sm` are both 28px high, in a page header as in a row, like fields and selects, so a line of controls is even. `lg` (36px) is for the one button of a sign-in page. An icon alone is `icon` or `icon-sm` (28px), `icon-xs` (24px) inside a dense row. The variant says how much a button matters.

**Icon size.** A 20px box with a 17px drawing (`size-5 p-[1.5px]`) in icon buttons, in the rows of menus and in the sidebar, because Hugeicons fill their box to the edge; 16px beside the text of a button, in a field, for chevrons and for checks. The kit sets these, so an icon needs a `size-*` only to differ.

## Layout and spacing

- Console apps use `AppShell` and start each page with `PageHeader`. Do not write your own shell, top bar or page title: the shared ones keep every product at the same compact density.
- An app's CSS changes brand colours at most (`--primary`, `--primary-foreground`, `--ring`). Do not override surfaces, sizes or component internals (`[data-slot=…]`) in an app; a change that every app needs belongs in the kit.
- Use the Tailwind scale; stay on `gap-2`, `gap-3`, `gap-4`, `gap-6` inside a view and `p-4` / `p-6` for surfaces, so screens line up with the components. Scale values also follow the density preset (`data-density`); `px` and arbitrary sizes (`h-[38px]`) do not, so they break compact and large.
- Use `rounded-*` utilities, never fixed pixel radii. They scale with `--radius`, so a theme can round the whole product at once.
- A box around a control shares its centre: the corner of the box is the corner of the control plus the gap between them. A menu is `rounded-xl` (14px) = `rounded-md` rows (8px) + `p-1.5` (6px); a control 1px inside a track is `rounded-(--radius-inner)`.
- Use theme colours (`bg-card`, `text-muted-foreground`, `border-border`), never hex or Tailwind palette colours (`text-gray-500`). Theme colours follow dark mode and custom themes; palette colours do not.
- Text sizes come from the Tailwind scale (`text-sm`, `text-base`); they follow the person's text-size setting through `--font-scale`. Do not set `px` font sizes.

## Accessibility

- Everything works with the keyboard: tab order follows reading order, and the focus ring (`ring`) is never removed. Components built on Base UI handle focus trapping, arrow keys and `Escape`; do not rebuild them with plain `div`s.
- Text contrast 4.5:1, large text and icons 3:1, in light and dark. `text-muted-foreground` is for secondary information only and sits just above 4.5:1, so do not make it lighter (`/70`, `opacity-60`).
- Targets are 28px tall on desktop (the default button) and never under 24px; they are larger on touch screens.
- Respect reduced motion: do not add animations that cannot be turned off with `motion-reduce:`.

## Texts and translation

- Plain language for non-developers: "Choose a folder", not "Select directory path". Avoid jargon in labels and errors; say what happened and what the person can do.
- Sentence case everywhere ("Save changes"), no full stops on buttons and labels.
- Components never hard-code the text they render for screen readers and tooltips (close, copy, loading, toggle sidebar, previous and next…). Those come from `UiLabelsProvider` in `@pp-techs/bb-ui/components/ui-labels`, English by default. In an app with translations, build the labels from your i18n and wrap the app once:

```tsx
<UiLabelsProvider labels={{ ...defaultUiLabels, close: t("common.close"), copy: t("common.copy") }}>
  <App />
</UiLabelsProvider>
```

- Single exceptions go through props such as `closeLabel` on `DialogContent`.

## Do and don't, in short

| Do                                              | Don't                                                    |
| ----------------------------------------------- | -------------------------------------------------------- |
| `<Button variant="ghost" size="icon-sm">` for X | `<Button className="bg-secondary">` or a bare `<button>` |
| Theme tokens: `bg-card`, `text-foreground`      | `bg-[#fafafa]`, `text-gray-700`                          |
| `Field` + `FieldError` for forms                | A `div` with a red `span`                                |
| `Item` rows, `Empty` for no data                | Hand-built list rows, a blank panel                      |
| `rounded-md` and friends                        | `rounded-[10px]`                                         |
| Import `@pp-techs/bb-ui/components/button`      | Copy a component file into the app and edit it           |
