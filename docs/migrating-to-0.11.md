# Moving an app to 0.11

The icons have the names of [Hugeicons](https://hugeicons.com/icons?style=Stroke&type=Rounded) now. The kit's own names for 118 icons are gone. The script below keeps every drawing as it was.

Rename them with the script of this repository, once per app and in the same change as the update:

```bash
node ../bb-ui/scripts/rename-icons.mjs src
```

Then format, type check and build. The script reads `import { … } from "@pp-techs/bb-ui/icons"`; look by hand for `import * as` and for names in strings.

**A type check does not find everything.** The names marked * also exist in Hugeicons, for another drawing: `LockIcon` still compiles, but is a round padlock.

`BotOffIcon` keeps its name and is now the drawing of Hugeicons. `ClipboardBlankIcon` and `RotateDeviceIcon` are the only icons we draw.

| Before 0.11             | Now                             |
| ----------------------- | ------------------------------- |
| `ActivityIcon`          | `Pulse01Icon`                   |
| `AlertTriangleIcon`     | `TriangleAlertIcon`             |
| `AlignCenterIcon`       | `TextAlignCenterIcon`           |
| `AlignLeftIcon` *       | `TextAlignLeftIcon`             |
| `AlignRightIcon` *      | `TextAlignRightIcon`            |
| `ArrowDownIcon`         | `ArrowDown02Icon`               |
| `ArrowLeftIcon`         | `ArrowLeft02Icon`               |
| `ArrowRightIcon`        | `ArrowRight02Icon`              |
| `ArrowUpCircleIcon`     | `CircleArrowUp02Icon`           |
| `ArrowUpIcon`           | `ArrowUp02Icon`                 |
| `ArrowUpRightIcon`      | `ArrowUpRight01Icon`            |
| `BookOpenIcon`          | `BookOpen01Icon`                |
| `BroomIcon`             | `CleanIcon`                     |
| `CalendarIcon`          | `Calendar04Icon`                |
| `CameraIcon`            | `Camera01Icon`                  |
| `CarIcon`               | `Car01Icon`                     |
| `ChartIcon` *           | `ChartColumnIcon`               |
| `CheckCircleIcon`       | `CheckmarkCircle02Icon`         |
| `ChevronsDownUpIcon` *  | `UnfoldLessIcon`                |
| `ChevronsUpDownIcon`    | `UnfoldMoreIcon`                |
| `ClipboardIcon` *       | `ClipboardBlankIcon`            |
| `ClockIcon`             | `Clock01Icon`                   |
| `CodeIcon` *            | `SourceCodeIcon`                |
| `CoffeeIcon`            | `Coffee03Icon`                  |
| `CoinsIcon`             | `Coins01Icon`                   |
| `ColumnInsertLeftIcon`  | `InsertColumnLeftIcon`          |
| `ColumnInsertRightIcon` | `InsertColumnRightIcon`         |
| `Columns3Icon`          | `LayoutThreeColumnIcon`         |
| `ColumnsIcon`           | `LayoutTwoColumnIcon`           |
| `CompassIcon` *         | `DiscoverCircleIcon`            |
| `DashboardIcon`         | `DashboardSquare01Icon`         |
| `DownloadIcon`          | `Download01Icon`                |
| `EyeIcon` *             | `ViewIcon`                      |
| `EyeOffIcon` *          | `ViewOffSlashIcon`              |
| `FileAlertIcon`         | `FileExclamationPointIcon`      |
| `FileIcon`              | `FileEmpty02Icon`               |
| `FileJsonIcon`          | `FileBracesIcon`                |
| `FilesIcon`             | `Files01Icon`                   |
| `FilterXIcon`           | `FilterRemoveIcon`              |
| `FingerprintIcon`       | `FingerPrintIcon`               |
| `FlaskIcon`             | `FlaskConicalIcon`              |
| `FolderIcon`            | `Folder01Icon`                  |
| `GlobeIcon` *           | `InternetIcon`                  |
| `GripIcon` *            | `GripVerticalIcon`              |
| `Heading1Icon`          | `Heading01Icon`                 |
| `Heading2Icon`          | `Heading02Icon`                 |
| `Heading3Icon`          | `Heading03Icon`                 |
| `HelpIcon`              | `HelpCircleIcon`                |
| `HomeIcon`              | `Home03Icon`                    |
| `ImageIcon`             | `Image01Icon`                   |
| `KeyIcon`               | `Key01Icon`                     |
| `LayoutIcon`            | `Layout01Icon`                  |
| `LifeBuoyIcon`          | `LifebuoyIcon`                  |
| `LinkIcon` *            | `Link04Icon`                    |
| `LockIcon` *            | `SquareLock01Icon`              |
| `LockOpenIcon` *        | `SquareUnlock01Icon`            |
| `MailIcon`              | `Mail01Icon`                    |
| `MapPinIcon` *          | `Location01Icon`                |
| `MaximizeIcon`          | `ArrowExpand01Icon`             |
| `MegaphoneIcon`         | `Megaphone01Icon`               |
| `MenuIcon` *            | `Menu01Icon`                    |
| `MessageDashedIcon`     | `MessageCircleDashedIcon`       |
| `MessageHelpIcon`       | `MessageCircleQuestionMarkIcon` |
| `MessageIcon`           | `Message01Icon`                 |
| `MessagePlusIcon`       | `MessageCirclePlusIcon`         |
| `MicIcon`               | `Mic01Icon`                     |
| `MinimizeIcon` *        | `ArrowShrink02Icon`             |
| `MinusCircleIcon`       | `MinusSignCircleIcon`           |
| `MoonIcon` *            | `Moon02Icon`                    |
| `PalmtreeIcon`          | `TreePalmIcon`                  |
| `PanelRightIcon` *      | `SidebarRightIcon`              |
| `PaperclipIcon` *       | `AttachmentIcon`                |
| `PencilIcon` *          | `Edit03Icon`                    |
| `PlusCircleIcon`        | `PlusSignCircleIcon`            |
| `ReceiptIcon` *         | `ReceiptTextIcon`               |
| `RefreshIcon` *         | `ReloadIcon`                    |
| `ResizeIcon`            | `MoveDiagonal01Icon`            |
| `RotateCcwIcon` *       | `Undo02Icon`                    |
| `RotateCwIcon` *        | `Refresh01Icon`                 |
| `RowInsertBottomIcon`   | `InsertRowDownIcon`             |
| `RowInsertTopIcon`      | `InsertRowUpIcon`               |
| `RowsIcon`              | `LayoutThreeRowIcon`            |
| `SearchIcon`            | `Search01Icon`                  |
| `SelectAreaIcon`        | `SquareDashedIcon`              |
| `SettingsIcon`          | `Settings01Icon`                |
| `ShareIcon`             | `Share08Icon`                   |
| `ShieldHelpIcon`        | `ShieldQuestionMarkIcon`        |
| `ShieldIcon`            | `Shield01Icon`                  |
| `ShoppingBagIcon`       | `ShoppingBag01Icon`             |
| `ShoppingCartIcon`      | `ShoppingCart01Icon`            |
| `SidebarIcon`           | `SidebarLeftIcon`               |
| `SlidersIcon`           | `SlidersHorizontalIcon`         |
| `SortIcon`              | `ArrowUpDownIcon`               |
| `StoreIcon`             | `Store01Icon`                   |
| `SunIcon`               | `Sun03Icon`                     |
| `TabletIcon`            | `Tablet01Icon`                  |
| `TagIcon`               | `Tag01Icon`                     |
| `TargetIcon`            | `Target01Icon`                  |
| `TerminalIcon` *        | `SquareTerminalIcon`            |
| `TextCursorInputIcon`   | `InputCursorTextIcon`           |
| `TimerIcon`             | `StopWatchIcon`                 |
| `UndoIcon` *            | `Undo03Icon`                    |
| `UnlinkIcon`            | `Unlink04Icon`                  |
| `UploadIcon`            | `Upload01Icon`                  |
| `UserCheckIcon`         | `UserCheck01Icon`               |
| `UserCogIcon` *         | `UserSettings01Icon`            |
| `UserLockIcon`          | `UserLock01Icon`                |
| `UserMinusIcon`         | `UserMinus01Icon`               |
| `UserPlusIcon` *        | `UserAdd01Icon`                 |
| `UserXIcon` *           | `UserRemove01Icon`              |
| `VideoIcon`             | `Video01Icon`                   |
| `VolumeIcon` *          | `VolumeHighIcon`                |
| `VolumeOffIcon` *       | `VolumeXIcon`                   |
| `WalletIcon`            | `Wallet01Icon`                  |
| `WifiOffIcon`           | `WifiOff01Icon`                 |
| `WorkflowIcon` *        | `WorkflowSquare02Icon`          |
| `WrenchIcon`            | `Wrench01Icon`                  |
| `XCircleIcon`           | `CancelCircleIcon`              |
