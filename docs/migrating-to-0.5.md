# Moving an app to 0.5 and 0.6

0.5 takes its look from the Figma file "BB UI". Most of it arrives by itself. Four things need a look in each app.

## 1. Corner classes mean something else

The names now equal the ones in Figma. If the app writes `rounded-*` itself, replace the class, all in one pass (`rounded-xl` appears on both sides):

| Before 0.5                              | Now                 | For                                       |
| --------------------------------------- | ------------------- | ----------------------------------------- |
| `rounded-md` (4px), `rounded-lg` (5px)  | `rounded-sm` (4px)  | Checkbox, kbd, something inside a control |
| `rounded-xl` (7px), `rounded-2xl` (9px) | `rounded-md` (8px)  | Buttons, fields, menu rows                |
| `rounded-3xl` (11px)                    | `rounded-lg` (12px) | Menus, popovers, alerts, panels           |
| `rounded-4xl` (13px)                    | `rounded-xl` (16px) | Cards, dialogs                            |

Nothing is rounder than 16px now: `2xl`, `3xl` and `4xl` are the same as `xl`. An app that sets `--radius` sets the corner of a button (it was 0.3125rem, now 0.5rem).

## 2. The extra-small button is gone

`<Button size="xs">` is a type error: use `size="sm"` (28px). `size="lg"` is 40px, was 36px. `icon-xs` (24px) stays, for dense toolbars. `InputGroupButton` keeps its own `xs`.

## 3. Quiet buttons are filled

- Cancel and other quiet actions: `secondary`. `DialogFooter` and `AlertDialogCancel` do this by themselves.
- A button that opens a list: `ghost` with a chevron.
- A filter of a list: `outline` with `className="border-dashed"` and a `PlusCircleIcon` in front, as before 0.5.
- The button of an `Alert`: `secondary` inside `AlertAction`, which gives it the colour of the alert (from 0.6; `outline` before).
- `ToggleGroup` without a `variant` is now one filled track with a raised item. Pass `variant="outline"` to keep separate buttons.

Take away borders and rings the app adds to cards, menus, dialogs and toasts: the kit draws their edge. From 0.6 a `Card` is white like the page, with a hairline and a small shadow, so `bg-card` alone no longer shows a box: use `Card`, a `border`, or `bg-muted`.

An app that adds its own padding inside `AppShellSidebar` can take it away: the header, groups and footer no longer add 8px on top of the sidebar's own.

## 4. Icons

The kit no longer installs `lucide-react`. An app that imports it must list it in its own `package.json`. Replace what has a PP icon with `@pp-techs/bb-ui/icons`; the names are the Figma ones:

| lucide-react                                                            | `@pp-techs/bb-ui/icons` |
| ----------------------------------------------------------------------- | ----------------------- |
| `Trash2Icon`                                                            | `TrashIcon`             |
| `Loader2Icon`, `LoaderCircleIcon`                                       | `LoaderIcon`            |
| `CircleCheckIcon`, `CheckCircle2Icon`                                   | `CheckCircleIcon`       |
| `CircleAlertIcon`                                                       | `AlertCircleIcon`       |
| `TriangleAlertIcon`                                                     | `AlertTriangleIcon`     |
| `CircleXIcon`, `OctagonXIcon`                                           | `XCircleIcon`           |
| `RefreshCwIcon`                                                         | `RefreshIcon`           |
| `EllipsisIcon`                                                          | `MoreHorizontalIcon`    |
| `PanelLeftIcon`                                                         | `SidebarIcon`           |
| `LayoutDashboardIcon`, `LayoutGridIcon`                                 | `DashboardIcon`         |
| `Building2Icon`                                                         | `BuildingIcon`          |
| `KeyRoundIcon`                                                          | `KeyIcon`               |
| `MessageSquareIcon`                                                     | `MessageIcon`           |
| `SlidersHorizontalIcon`, `Settings2Icon`                                | `SlidersIcon`           |
| `CircleHelpIcon`                                                        | `HelpIcon`              |
| `ArrowUpDownIcon`                                                       | `SortIcon`              |
| `ArrowRightLeftIcon`                                                    | `ArrowLeftRightIcon`    |
| `MoveRightIcon`                                                         | `ArrowRightIcon`        |
| `CircleArrowUpIcon`                                                     | `ArrowUpCircleIcon`     |
| `BroomSparklesIcon`                                                     | `BroomIcon`             |
| `CalendarCogIcon`                                                       | `CalendarClockIcon`     |
| `CalendarRangeIcon`                                                     | `CalendarDaysIcon`      |
| `CalendarHeartIcon`                                                     | `CalendarIcon`          |
| `BarChart3Icon`, `ChartColumnIcon`                                      | `ChartIcon`             |
| `ChevronsUpIcon`                                                        | `ChevronUpIcon`         |
| `UploadCloudIcon`                                                       | `CloudUploadIcon`       |
| `BetweenVerticalStartIcon`                                              | `ColumnInsertLeftIcon`  |
| `BetweenVerticalEndIcon`                                                | `ColumnInsertRightIcon` |
| `Columns2Icon`                                                          | `ColumnsIcon`           |
| `ClipboardCopyIcon`                                                     | `CopyIcon`              |
| `BadgeDollarSignIcon`, `CircleDollarSignIcon`                           | `DollarCircleIcon`      |
| `SquareArrowOutUpRightIcon`                                             | `ExternalLinkIcon`      |
| `FileWarningIcon`                                                       | `FileAlertIcon`         |
| `FileInputIcon`                                                         | `FileDownIcon`          |
| `FilePenLineIcon`                                                       | `FilePenIcon`           |
| `FilePlus2Icon`                                                         | `FilePlusIcon`          |
| `FileStackIcon`                                                         | `FilesIcon`             |
| `FlaskConicalIcon`                                                      | `FlaskIcon`             |
| `FolderInputIcon`                                                       | `FolderDownIcon`        |
| `RabbitIcon`                                                            | `GaugeIcon`             |
| `GripVerticalIcon`                                                      | `GripIcon`              |
| `HouseIcon`                                                             | `HomeIcon`              |
| `FolderKanbanIcon`, `SquareKanbanIcon`                                  | `KanbanIcon`            |
| `PanelTopIcon`, `PanelsTopLeftIcon`                                     | `LayoutIcon`            |
| `LibraryBigIcon`                                                        | `LibraryIcon`           |
| `Link2Icon`                                                             | `LinkIcon`              |
| `ListEndIcon`                                                           | `ListIcon`              |
| `LockKeyholeIcon`                                                       | `LockIcon`              |
| `MailPlusIcon`                                                          | `MailIcon`              |
| `Maximize2Icon`, `MoveDiagonal2Icon`, `ScalingIcon`                     | `MaximizeIcon`          |
| `MessageCircleQuestionIcon`                                             | `MessageHelpIcon`       |
| `MessageCircleIcon`, `MessageSquareDashedIcon`, `MessageSquareTextIcon` | `MessageIcon`           |
| `MessageSquarePlusIcon`                                                 | `MessagePlusIcon`       |
| `Minimize2Icon`                                                         | `MinimizeIcon`          |
| `EllipsisVerticalIcon`                                                  | `MoreVerticalIcon`      |
| `NotebookPenIcon`                                                       | `NotebookIcon`          |
| `BoxIcon`                                                               | `PackageIcon`           |
| `TreePalmIcon`                                                          | `PalmtreeIcon`          |
| `PanelRightOpenIcon`                                                    | `PanelRightIcon`        |
| `CirclePauseIcon`                                                       | `PauseCircleIcon`       |
| `PenLineIcon`, `PencilRulerIcon`                                        | `PencilIcon`            |
| `BadgePercentIcon`                                                      | `PercentCircleIcon`     |
| `CircleFadingPlusIcon`                                                  | `PlusCircleIcon`        |
| `ReceiptTextIcon`                                                       | `ReceiptIcon`           |
| `RotateCcwSquareIcon`                                                   | `RotateCcwIcon`         |
| `BetweenHorizontalEndIcon`                                              | `RowInsertBottomIcon`   |
| `BetweenHorizontalStartIcon`                                            | `RowInsertTopIcon`      |
| `Rows3Icon`                                                             | `RowsIcon`              |
| `ScrollTextIcon`                                                        | `ScrollIcon`            |
| `SquareDashedIcon`, `SquareDashedMousePointerIcon`                      | `SelectAreaIcon`        |
| `CogIcon`                                                               | `SettingsIcon`          |
| `Share2Icon`                                                            | `ShareIcon`             |
| `ShieldQuestionIcon`                                                    | `ShieldHelpIcon`        |
| `ArrowDownAzIcon`                                                       | `SortIcon`              |
| `PencilSparklesIcon`                                                    | `SparklesIcon`          |
| `TablePropertiesIcon`                                                   | `TableIcon`             |
| `GoalIcon`                                                              | `TargetIcon`            |
| `SquareTerminalIcon`                                                    | `TerminalIcon`          |
| `WholeWordIcon`                                                         | `TypeIcon`              |
| `Undo2Icon`, `UndoDotIcon`                                              | `UndoIcon`              |
| `UserRoundCheckIcon`                                                    | `UserCheckIcon`         |
| `UserRoundIcon`                                                         | `UserIcon`              |
| `UserRoundXIcon`                                                        | `UserXIcon`             |
| `UsersRoundIcon`                                                        | `UsersIcon`             |
| `Volume2Icon`                                                           | `VolumeIcon`            |
| `VolumeXIcon`                                                           | `VolumeOffIcon`         |

## From 0.5 to 0.6

0.6 is lighter and follows shadcn's "rhea" style more closely. Check these in the app:

- `bg-card` without a border: it is now the colour of the page. Use `Card`, `border` or `bg-muted`.
- `bg-input/50` and the like: `input` is already see-through, so use `bg-input`.
- `<Slider>` with `children` (tick marks) is a type error. The slider is the plain one of shadcn; an app that wants another look makes its own.
- `variant="outline"` on the button of an `Alert`: use `secondary` in `AlertAction`.
- A `Card` inside a `Carousel` takes `m-1`, or its hairline is cut off.
- `text-muted-foreground` with an opacity (`/70`): the colour itself is lighter now, so take the opacity away.

## What an app can delete

- Cards coloured red or yellow to act as a warning: use `<Alert variant="warning">` (also `info`, `success`, `destructive`).
- CSS that shrinks the kit's text to 12px: set `data-density="dense"` on `<html>`.
- Overrides of `--sidebar-primary` and `--sidebar-ring`: they follow `--primary` and `--ring`, and so do the hover, link and icon accent colours. A brand sets `--primary`, `--primary-foreground` and `--ring`.
