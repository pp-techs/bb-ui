<!-- Copied from docs/components.md by scripts/sync-skill.mjs; edit the original. -->

# Components

Every component is one file: `@pp-techs/bb-ui/components/<name>`. Parts are named after their parent (`Dialog`, `DialogTrigger`, `DialogContent`…). The example app has a page for each; it is the quickest way to see variants and states.

## Pick by job

| I need to…                              | Use                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Trigger an action                       | `button` (`Toggle` for on/off, `ToggleGroup` for a set)                                                                         |
| Ask a short question                    | `dialog`                                                                                                                        |
| Confirm a destructive or final action   | `alert-dialog`                                                                                                                  |
| Show a bottom panel on mobile           | `drawer`                                                                                                                        |
| Show a form or details beside the page  | `sheet`                                                                                                                         |
| Show a menu of actions                  | `dropdown-menu` (`context-menu` on right click, `menubar` for an app menu bar)                                                  |
| Group related buttons                   | `button-group`                                                                                                                  |
| Pick one from a list                    | `select` (few), `native-select` (plain browser select), `combobox` (many, searchable input), `command` (palette), `radio-group` |
| Pick several / turn on                  | `checkbox`, `switch`                                                                                                            |
| Enter text                              | `input`, `textarea`, `input-group` (with buttons or icons), `input-otp` (one-time code)                                         |
| Lay out a labelled form                 | `field` (with `label`)                                                                                                          |
| Enter a number or a date                | `slider`, `calendar`                                                                                                            |
| Show a list of things as rows           | `item`                                                                                                                          |
| Show data in a grid                     | `table` (`pagination` below it, `chart` for graphs)                                                                             |
| Group content on a surface              | `card`                                                                                                                          |
| Show a person or account                | `avatar`                                                                                                                        |
| Keep a media ratio                      | `aspect-ratio`                                                                                                                  |
| Page through slides                     | `carousel`; a `Card` in it takes `m-1`, or its hairline is cut off                                                              |
| Show progress of a task                 | `progress`                                                                                                                      |
| Show a short note, state or count       | `alert`, `badge`, `kbd`                                                                                                         |
| Explain an icon or truncated text       | `tooltip` (short), `hover-card` (rich preview)                                                                                  |
| Show floating content next to a trigger | `popover`                                                                                                                       |
| Fold away detail                        | `collapsible` (one), `accordion` (a list of sections)                                                                           |
| Switch between views of the same data   | `tabs`                                                                                                                          |
| Say nothing is here yet                 | `empty`                                                                                                                         |
| Say something is loading                | `skeleton` (layout known), `spinner` (unknown)                                                                                  |
| Tell the person what just happened      | `sonner` (toasts)                                                                                                               |
| Scroll a region with a styled scrollbar | `scroll-area`                                                                                                                   |
| Build the app shell and navigation      | `app-shell` (the frame every console app uses), `sidebar` parts inside it, `breadcrumb` for the path                            |
| Start a page                            | `page-header` (title, description, actions; `PageHeaderBack` for detail pages)                                                  |
| Resize panels by dragging               | `resizable`                                                                                                                     |
| Ask a short series of questions         | `questionnaire`                                                                                                                 |
| Support right-to-left text              | `direction`                                                                                                                     |
| Divide content                          | `separator`                                                                                                                     |

## Chat and agent blocks

These compose for an agent conversation (`questionnaire`, the step-by-step question flow, is in the table above):

| Component          | What it is                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `message`          | One turn: `MessageGroup` of `Message` with `MessageAvatar`, `MessageHeader`, `MessageContent`, `MessageFooter`.                       |
| `bubble`           | The coloured shape of a message: `BubbleGroup`, `Bubble`, `BubbleContent`, `BubbleReactions`.                                         |
| `message-scroller` | The scrolling transcript: keeps a sent message in place while the reply grows, shows a jump-to-end button.                            |
| `attachment`       | A file or image chip with media, title, description and actions; `AttachmentGroup` for a row.                                         |
| `marker`           | A divider (`variant="separator"`, "Today") or a status line ("Agent finished") inside a conversation.                                 |
| `trace`            | The agent's steps: `Trace` of `TraceLine` with icon, title, description and a collapsible detail.                                     |
| `code-block`       | Code with a header, line numbers, a copy button and a footer. Pass plain text, or your own highlighted lines through `CodeBlockLine`. |
| `ui-labels`        | Not visual: the texts the components render themselves, translatable (see ui-guidelines).                                             |

The "Blocks" section of the example app shows them together: chat, an agent run log, code, a settings form, and a confirm dialog plus sheet flow.

## App shell and page header

Every PP console app (Cloud Console, PP Base, PP Finance, AI Router) uses the same frame, so they look and feel like one product. Compose it, do not rebuild it:

```tsx
<AppShell>
  <AppShellSidebar>
    <SidebarHeader>…</SidebarHeader>
    <SidebarContent>…</SidebarContent>
    <SidebarFooter>…</SidebarFooter>
    <SidebarRail />
  </AppShellSidebar>
  <AppShellMain>
    <AppShellHeader>
      <Breadcrumb>…</Breadcrumb>
      <AppShellHeaderActions>…</AppShellHeaderActions>
    </AppShellHeader>
    <AppShellContent>
      <PageHeader title="Members" description="…" actions={<Button>Invite member</Button>} />…
    </AppShellContent>
  </AppShellMain>
</AppShell>
```

- `AppShellSidebar` is the inset sidebar (the sidebar colour frames the window, the page sits on a raised panel) that folds to icons. `AppShellHeader` is a 3rem bar with the toggle; `AppShellContent` is the only scrolling area, capped at `max-w-6xl` (`width="wide"` or `"full"` for big tables and boards) with `p-4 md:p-6` and `gap-6` between sections.
- The density is compact on purpose: the page title is `text-base font-medium`, the same size as card titles. Do not make it bigger in the app; the sidebar and breadcrumb already say where you are.
- Pass the router's link through `render` (`<PageHeaderBack render={<Link to="/people" />}>People</PageHeaderBack>`), and give `AppShellContent` an `id` if the router restores scroll per element.

## Variants you will use most

**Badge** `variant`: `default`, `secondary`, `destructive`, `success`, `warning`, `info`, `outline`, `ghost`, `link`. Statuses use `success` (paid, approved, healthy), `warning` (pending, expiring), `destructive` (failed, overdue) and `secondary` (neutral).

**Button** `variant`: `default` (main action), `secondary` (quiet), `ghost` (toolbars, close buttons, buttons that open a list), `outline` (with `border-dashed`, the filters of a list; nothing else), `destructive`, `link`. `size`: `sm` (28px), `default` (32px), `lg` (40px), and square `icon-xs`, `icon-sm`, `icon`, `icon-lg` for icon-only buttons.

**Alert** `variant`: `default`, `info`, `success`, `warning`, `destructive`. Do not colour a `Card` to warn people. Its button is `size="sm" variant="secondary"` in `AlertAction`, where it takes the colour of the alert.

**ToggleGroup** is one filled track with a raised item; `variant="outline"` gives separate buttons.

**Icons** come from `@pp-techs/bb-ui/icons` (`import { UserPlusIcon } from "@pp-techs/bb-ui/icons"`): the whole free set of Hugeicons (MIT, about 6,100 icons) under the names it has there (`AiBrain03Icon`), plus our own names for common ones (`TrashIcon`) and a few we drew. One colour, a 1.5px line. Where both have a name, ours wins: `LockIcon` is their `SquareLock01Icon`. Do not install `@hugeicons/*` in an app. An icon takes the text colour (`text-muted-foreground`, `text-destructive`), so it needs nothing extra on a coloured surface. The Icons page of the example app lists them.

**Composition with `render`.** Base UI components take a `render` prop to change the element they draw, instead of shadcn's `asChild`:

```tsx
<DialogTrigger render={<Button variant="secondary" />}>Open</DialogTrigger>
<Button render={<a href="/docs" />}>Docs</Button>
```

**State attributes.** Style states with Base UI's data attributes: `data-open`, `data-checked`, `data-disabled`, `data-highlighted`.
