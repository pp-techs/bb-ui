// Gives an app the icon names of bb-ui 0.11, which are those of Hugeicons. Run it once per app, before
// anything uses a new name: `node scripts/rename-icons.mjs <folder>...`, then format and type check.
// It changes only names imported from `@pp-techs/bb-ui/icons`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RENAMED = {
  ActivityIcon: "Pulse01Icon",
  AlertTriangleIcon: "TriangleAlertIcon",
  AlignCenterIcon: "TextAlignCenterIcon",
  AlignLeftIcon: "TextAlignLeftIcon",
  AlignRightIcon: "TextAlignRightIcon",
  ArrowDownIcon: "ArrowDown02Icon",
  ArrowLeftIcon: "ArrowLeft02Icon",
  ArrowRightIcon: "ArrowRight02Icon",
  ArrowUpCircleIcon: "CircleArrowUp02Icon",
  ArrowUpIcon: "ArrowUp02Icon",
  ArrowUpRightIcon: "ArrowUpRight01Icon",
  BookOpenIcon: "BookOpen01Icon",
  BroomIcon: "CleanIcon",
  CalendarIcon: "Calendar04Icon",
  CameraIcon: "Camera01Icon",
  CarIcon: "Car01Icon",
  ChartIcon: "ChartColumnIcon",
  CheckCircleIcon: "CheckmarkCircle02Icon",
  ChevronsDownUpIcon: "UnfoldLessIcon",
  ChevronsUpDownIcon: "UnfoldMoreIcon",
  ClipboardIcon: "ClipboardBlankIcon",
  ClockIcon: "Clock01Icon",
  CodeIcon: "SourceCodeIcon",
  CoffeeIcon: "Coffee03Icon",
  CoinsIcon: "Coins01Icon",
  ColumnInsertLeftIcon: "InsertColumnLeftIcon",
  ColumnInsertRightIcon: "InsertColumnRightIcon",
  Columns3Icon: "LayoutThreeColumnIcon",
  ColumnsIcon: "LayoutTwoColumnIcon",
  CompassIcon: "DiscoverCircleIcon",
  DashboardIcon: "DashboardSquare01Icon",
  DownloadIcon: "Download01Icon",
  EyeIcon: "ViewIcon",
  EyeOffIcon: "ViewOffSlashIcon",
  FileAlertIcon: "FileExclamationPointIcon",
  FileIcon: "FileEmpty02Icon",
  FileJsonIcon: "FileBracesIcon",
  FilesIcon: "Files01Icon",
  FilterXIcon: "FilterRemoveIcon",
  FingerprintIcon: "FingerPrintIcon",
  FlaskIcon: "FlaskConicalIcon",
  FolderIcon: "Folder01Icon",
  GlobeIcon: "InternetIcon",
  GripIcon: "GripVerticalIcon",
  Heading1Icon: "Heading01Icon",
  Heading2Icon: "Heading02Icon",
  Heading3Icon: "Heading03Icon",
  HelpIcon: "HelpCircleIcon",
  HomeIcon: "Home03Icon",
  ImageIcon: "Image01Icon",
  KeyIcon: "Key01Icon",
  LayoutIcon: "Layout01Icon",
  LifeBuoyIcon: "LifebuoyIcon",
  LinkIcon: "Link04Icon",
  LockIcon: "SquareLock01Icon",
  LockOpenIcon: "SquareUnlock01Icon",
  MailIcon: "Mail01Icon",
  MapPinIcon: "Location01Icon",
  MaximizeIcon: "ArrowExpand01Icon",
  MegaphoneIcon: "Megaphone01Icon",
  MenuIcon: "Menu01Icon",
  MessageDashedIcon: "MessageCircleDashedIcon",
  MessageHelpIcon: "MessageCircleQuestionMarkIcon",
  MessageIcon: "Message01Icon",
  MessagePlusIcon: "MessageCirclePlusIcon",
  MicIcon: "Mic01Icon",
  MinimizeIcon: "ArrowShrink02Icon",
  MinusCircleIcon: "MinusSignCircleIcon",
  MoonIcon: "Moon02Icon",
  PalmtreeIcon: "TreePalmIcon",
  PanelRightIcon: "SidebarRightIcon",
  PaperclipIcon: "AttachmentIcon",
  PencilIcon: "Edit03Icon",
  PlusCircleIcon: "PlusSignCircleIcon",
  ReceiptIcon: "ReceiptTextIcon",
  RefreshIcon: "ReloadIcon",
  ResizeIcon: "MoveDiagonal01Icon",
  RotateCcwIcon: "Undo02Icon",
  RotateCwIcon: "Refresh01Icon",
  RowInsertBottomIcon: "InsertRowDownIcon",
  RowInsertTopIcon: "InsertRowUpIcon",
  RowsIcon: "LayoutThreeRowIcon",
  SearchIcon: "Search01Icon",
  SelectAreaIcon: "SquareDashedIcon",
  SettingsIcon: "Settings01Icon",
  ShareIcon: "Share08Icon",
  ShieldHelpIcon: "ShieldQuestionMarkIcon",
  ShieldIcon: "Shield01Icon",
  ShoppingBagIcon: "ShoppingBag01Icon",
  ShoppingCartIcon: "ShoppingCart01Icon",
  SidebarIcon: "SidebarLeftIcon",
  SlidersIcon: "SlidersHorizontalIcon",
  SortIcon: "ArrowUpDownIcon",
  StoreIcon: "Store01Icon",
  SunIcon: "Sun03Icon",
  TabletIcon: "Tablet01Icon",
  TagIcon: "Tag01Icon",
  TargetIcon: "Target01Icon",
  TerminalIcon: "SquareTerminalIcon",
  TextCursorInputIcon: "InputCursorTextIcon",
  TimerIcon: "StopWatchIcon",
  UndoIcon: "Undo03Icon",
  UnlinkIcon: "Unlink04Icon",
  UploadIcon: "Upload01Icon",
  UserCheckIcon: "UserCheck01Icon",
  UserCogIcon: "UserSettings01Icon",
  UserLockIcon: "UserLock01Icon",
  UserMinusIcon: "UserMinus01Icon",
  UserPlusIcon: "UserAdd01Icon",
  UserXIcon: "UserRemove01Icon",
  VideoIcon: "Video01Icon",
  VolumeIcon: "VolumeHighIcon",
  VolumeOffIcon: "VolumeXIcon",
  WalletIcon: "Wallet01Icon",
  WifiOffIcon: "WifiOff01Icon",
  WorkflowIcon: "WorkflowSquare02Icon",
  WrenchIcon: "Wrench01Icon",
  XCircleIcon: "CancelCircleIcon",
};

const IMPORT = /import (?:type )?\{([^}]*)\} from "(?:@pp-techs\/bb-ui|\.\.?)\/icons";/g;
const folders = process.argv.slice(2);
if (folders.length === 0) throw new Error("Usage: node scripts/rename-icons.mjs <folder>...");

let changed = 0;
for (const folder of folders) {
  for (const entry of readdirSync(folder, { recursive: true })) {
    if (!/\.[jt]sx?$/.test(entry) || /(^|[\\/])(node_modules|dist)[\\/]/.test(entry)) continue;
    const file = join(folder, entry);
    const source = readFileSync(file, "utf8");
    // `X as Y` is renamed in the import only: the file goes on using Y.
    const used = new Set();
    let text = source.replace(IMPORT, (statement, list) => {
      const names = list
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);
      const next = names.map((part) => {
        const [name, alias] = part.split(/\s+as\s+/);
        if (!Object.hasOwn(RENAMED, name)) return part;
        if (!alias) used.add(name);
        return alias ? `${RENAMED[name]} as ${alias}` : RENAMED[name];
      });
      return statement.replace(`{${list}}`, () => `{ ${[...new Set(next)].join(", ")} }`);
    });
    if (used.size > 0) {
      text = text.replace(
        new RegExp(`(?<![\\w.-])(${[...used].join("|")})\\b`, "g"),
        (name) => RENAMED[name],
      );
    }
    if (text === source) continue;
    writeFileSync(file, text);
    changed++;
  }
}
console.log(`Renamed icons in ${changed} files`);
