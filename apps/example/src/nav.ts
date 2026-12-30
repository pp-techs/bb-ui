import type { ComponentType } from "react";
import {
  BlocksIcon,
  SourceCodeIcon,
  DashboardSquare01Icon,
  Layout01Icon,
  Message01Icon,
  Settings01Icon,
  WorkflowSquare02Icon,
} from "@pp-techs/bb-ui/icons";

import { InstallationPage } from "./pages/guide/installation";
import { IconsPage } from "./pages/guide/icons";
import { SetupPage } from "./pages/guide/setup";
import { SkillPage } from "./pages/guide/skill";
import { ThemingPage } from "./pages/guide/theming";
import { ChatPage } from "./pages/blocks/chat";
import { CodePage } from "./pages/blocks/code";
import { ConsolePage } from "./pages/blocks/console";
import { FlowsPage } from "./pages/blocks/flows";
import { ModalsPage } from "./pages/blocks/modals";
import { SettingsPage } from "./pages/blocks/settings";
import { TracePage as TraceBlockPage } from "./pages/blocks/trace";
import { AccordionPage } from "./pages/components/accordion";
import { AlertPage } from "./pages/components/alert";
import { AlertDialogPage } from "./pages/components/alert-dialog";
import { AppShellPage } from "./pages/components/app-shell";
import { AspectRatioPage } from "./pages/components/aspect-ratio";
import { AttachmentPage } from "./pages/components/attachment";
import { AvatarPage } from "./pages/components/avatar";
import { BadgePage } from "./pages/components/badge";
import { BreadcrumbPage } from "./pages/components/breadcrumb";
import { BubblePage } from "./pages/components/bubble";
import { ButtonPage } from "./pages/components/button";
import { ButtonGroupPage } from "./pages/components/button-group";
import { CalendarPage } from "./pages/components/calendar";
import { CardPage } from "./pages/components/card";
import { CarouselPage } from "./pages/components/carousel";
import { ChartPage } from "./pages/components/chart";
import { CheckboxPage } from "./pages/components/checkbox";
import { CodeBlockPage } from "./pages/components/code-block";
import { CollapsiblePage } from "./pages/components/collapsible";
import { ComboboxPage } from "./pages/components/combobox";
import { CommandPage } from "./pages/components/command";
import { ContextMenuPage } from "./pages/components/context-menu";
import { DialogPage } from "./pages/components/dialog";
import { DirectionPage } from "./pages/components/direction";
import { DrawerPage } from "./pages/components/drawer";
import { DropdownMenuPage } from "./pages/components/dropdown-menu";
import { EmptyPage } from "./pages/components/empty";
import { FieldPage } from "./pages/components/field";
import { HoverCardPage } from "./pages/components/hover-card";
import { InputPage } from "./pages/components/input";
import { InputGroupPage } from "./pages/components/input-group";
import { InputOtpPage } from "./pages/components/input-otp";
import { ItemPage } from "./pages/components/item";
import { KbdPage } from "./pages/components/kbd";
import { LabelPage } from "./pages/components/label";
import { MarkerPage } from "./pages/components/marker";
import { MenubarPage } from "./pages/components/menubar";
import { MessagePage } from "./pages/components/message";
import { MessageScrollerPage } from "./pages/components/message-scroller";
import { NativeSelectPage } from "./pages/components/native-select";
import { NavigationMenuPage } from "./pages/components/navigation-menu";
import { PageHeaderPage } from "./pages/components/page-header";
import { PaginationPage } from "./pages/components/pagination";
import { PopoverPage } from "./pages/components/popover";
import { ProgressPage } from "./pages/components/progress";
import { QuestionnairePage } from "./pages/components/questionnaire";
import { RadioGroupPage } from "./pages/components/radio-group";
import { ResizablePage } from "./pages/components/resizable";
import { ScrollAreaPage } from "./pages/components/scroll-area";
import { SelectPage } from "./pages/components/select";
import { SeparatorPage } from "./pages/components/separator";
import { SheetPage } from "./pages/components/sheet";
import { SidebarPage } from "./pages/components/sidebar";
import { SkeletonPage } from "./pages/components/skeleton";
import { SliderPage } from "./pages/components/slider";
import { SonnerPage } from "./pages/components/sonner";
import { SpinnerPage } from "./pages/components/spinner";
import { SwitchPage } from "./pages/components/switch";
import { TablePage } from "./pages/components/table";
import { TabsPage } from "./pages/components/tabs";
import { TextareaPage } from "./pages/components/textarea";
import { TogglePage } from "./pages/components/toggle";
import { ToggleGroupPage } from "./pages/components/toggle-group";
import { TooltipPage } from "./pages/components/tooltip";
import { TracePage } from "./pages/components/trace";
import { UiLabelsPage } from "./pages/components/ui-labels";

export type NavPage = {
  id: string;
  title: string;
  Component: ComponentType;
};

export type ComponentPage = NavPage & {
  /** What it is for, in a few words. */
  description: string;
};

export type ComponentGroup = { title: string; pages: ComponentPage[] };

export type BlockPage = NavPage & {
  description: string;
  icon: ComponentType<{ className?: string }>;
};

/** How to install, set up, theme and use the kit, and the agent skill. */
export const guidePages: NavPage[] = [
  { id: "guide-install", title: "Installation", Component: InstallationPage },
  { id: "guide-setup", title: "Setup", Component: SetupPage },
  { id: "guide-skill", title: "Agent skill", Component: SkillPage },
  { id: "guide-icons", title: "Icons", Component: IconsPage },
  { id: "guide-theming", title: "Theming and rules", Component: ThemingPage },
];

/** The components by what they are for, as in the sidebar and on the overview. */
export const componentGroups: ComponentGroup[] = [
  {
    title: "Actions",
    pages: [
      { id: "button", title: "Button", description: "Starts an action", Component: ButtonPage },
      {
        id: "button-group",
        title: "Button group",
        description: "Related buttons as one control",
        Component: ButtonGroupPage,
      },
      {
        id: "toggle",
        title: "Toggle",
        description: "A button that stays on or off",
        Component: TogglePage,
      },
      {
        id: "toggle-group",
        title: "Toggle group",
        description: "Pick one or more of a small set",
        Component: ToggleGroupPage,
      },
    ],
  },
  {
    title: "Forms",
    pages: [
      {
        id: "field",
        title: "Field",
        description: "Label, hint and error around a control",
        Component: FieldPage,
      },
      { id: "label", title: "Label", description: "The name of a control", Component: LabelPage },
      { id: "input", title: "Input", description: "One line of text", Component: InputPage },
      {
        id: "textarea",
        title: "Textarea",
        description: "Several lines of text",
        Component: TextareaPage,
      },
      {
        id: "input-group",
        title: "Input group",
        description: "A field with icons, units or buttons",
        Component: InputGroupPage,
      },
      {
        id: "input-otp",
        title: "Input OTP",
        description: "One-time code",
        Component: InputOtpPage,
      },
      { id: "select", title: "Select", description: "Pick one of a few", Component: SelectPage },
      {
        id: "native-select",
        title: "Native select",
        description: "The select of the browser",
        Component: NativeSelectPage,
      },
      {
        id: "combobox",
        title: "Combobox",
        description: "Pick from a long list by typing",
        Component: ComboboxPage,
      },
      {
        id: "checkbox",
        title: "Checkbox",
        description: "Yes or no, sent later",
        Component: CheckboxPage,
      },
      {
        id: "radio-group",
        title: "Radio group",
        description: "Pick one of 2 to 5, all visible",
        Component: RadioGroupPage,
      },
      {
        id: "switch",
        title: "Switch",
        description: "A setting that applies at once",
        Component: SwitchPage,
      },
      {
        id: "slider",
        title: "Slider",
        description: "A rough number or a range",
        Component: SliderPage,
      },
      {
        id: "calendar",
        title: "Calendar",
        description: "Pick a date or a period",
        Component: CalendarPage,
      },
    ],
  },
  {
    title: "Menus",
    pages: [
      {
        id: "dropdown-menu",
        title: "Dropdown menu",
        description: "Actions behind a button",
        Component: DropdownMenuPage,
      },
      {
        id: "context-menu",
        title: "Context menu",
        description: "Actions on right click",
        Component: ContextMenuPage,
      },
      {
        id: "menubar",
        title: "Menubar",
        description: "The menu bar of an app",
        Component: MenubarPage,
      },
      {
        id: "command",
        title: "Command",
        description: "Search and run actions",
        Component: CommandPage,
      },
    ],
  },
  {
    title: "Overlays",
    pages: [
      {
        id: "dialog",
        title: "Dialog",
        description: "A short task over the page",
        Component: DialogPage,
      },
      {
        id: "alert-dialog",
        title: "Alert dialog",
        description: "Confirm something final",
        Component: AlertDialogPage,
      },
      {
        id: "sheet",
        title: "Sheet",
        description: "A form or details beside the page",
        Component: SheetPage,
      },
      {
        id: "drawer",
        title: "Drawer",
        description: "A panel from the edge, for phones",
        Component: DrawerPage,
      },
      {
        id: "popover",
        title: "Popover",
        description: "Content next to its trigger",
        Component: PopoverPage,
      },
      {
        id: "hover-card",
        title: "Hover card",
        description: "A preview on hover",
        Component: HoverCardPage,
      },
      {
        id: "tooltip",
        title: "Tooltip",
        description: "A few words about an icon",
        Component: TooltipPage,
      },
    ],
  },
  {
    title: "Navigation",
    pages: [
      { id: "tabs", title: "Tabs", description: "Views of the same thing", Component: TabsPage },
      {
        id: "breadcrumb",
        title: "Breadcrumb",
        description: "The path to this page",
        Component: BreadcrumbPage,
      },
      {
        id: "pagination",
        title: "Pagination",
        description: "Pages of a long list",
        Component: PaginationPage,
      },
      {
        id: "navigation-menu",
        title: "Navigation menu",
        description: "The top menu of a site",
        Component: NavigationMenuPage,
      },
    ],
  },
  {
    title: "Layout",
    pages: [
      {
        id: "app-shell",
        title: "App shell",
        description: "The frame of a console app",
        Component: AppShellPage,
      },
      {
        id: "sidebar",
        title: "Sidebar",
        description: "The parts of a side menu",
        Component: SidebarPage,
      },
      {
        id: "page-header",
        title: "Page header",
        description: "Title and actions of a page",
        Component: PageHeaderPage,
      },
      {
        id: "card",
        title: "Card",
        description: "A group of content on a surface",
        Component: CardPage,
      },
      {
        id: "accordion",
        title: "Accordion",
        description: "Sections that fold, as a list",
        Component: AccordionPage,
      },
      {
        id: "collapsible",
        title: "Collapsible",
        description: "One part that folds",
        Component: CollapsiblePage,
      },
      {
        id: "resizable",
        title: "Resizable",
        description: "Panels resized by dragging",
        Component: ResizablePage,
      },
      {
        id: "scroll-area",
        title: "Scroll area",
        description: "A region with its own scrollbar",
        Component: ScrollAreaPage,
      },
      {
        id: "separator",
        title: "Separator",
        description: "A line between content",
        Component: SeparatorPage,
      },
      {
        id: "aspect-ratio",
        title: "Aspect ratio",
        description: "Keeps the shape of media",
        Component: AspectRatioPage,
      },
    ],
  },
  {
    title: "Data display",
    pages: [
      {
        id: "item",
        title: "Item",
        description: "A row with picture, text and actions",
        Component: ItemPage,
      },
      { id: "table", title: "Table", description: "Rows and columns", Component: TablePage },
      {
        id: "chart",
        title: "Chart",
        description: "Graphs in the theme colours",
        Component: ChartPage,
      },
      {
        id: "avatar",
        title: "Avatar",
        description: "A person or an account",
        Component: AvatarPage,
      },
      { id: "badge", title: "Badge", description: "A state or a count", Component: BadgePage },
      { id: "kbd", title: "Kbd", description: "A key of the keyboard", Component: KbdPage },
      {
        id: "carousel",
        title: "Carousel",
        description: "Slides to page through",
        Component: CarouselPage,
      },
    ],
  },
  {
    title: "Feedback",
    pages: [
      {
        id: "alert",
        title: "Alert",
        description: "A message that stays on the page",
        Component: AlertPage,
      },
      {
        id: "sonner",
        title: "Sonner",
        description: "A toast after an action",
        Component: SonnerPage,
      },
      {
        id: "progress",
        title: "Progress",
        description: "How far a task has got",
        Component: ProgressPage,
      },
      {
        id: "spinner",
        title: "Spinner",
        description: "Loading, length unknown",
        Component: SpinnerPage,
      },
      {
        id: "skeleton",
        title: "Skeleton",
        description: "Loading, layout known",
        Component: SkeletonPage,
      },
      { id: "empty", title: "Empty", description: "Nothing here yet", Component: EmptyPage },
    ],
  },
  {
    title: "Chat and agents",
    pages: [
      {
        id: "message",
        title: "Message",
        description: "One turn of a conversation",
        Component: MessagePage,
      },
      {
        id: "bubble",
        title: "Bubble",
        description: "The coloured shape of a message",
        Component: BubblePage,
      },
      {
        id: "message-scroller",
        title: "Message scroller",
        description: "The scrolling transcript",
        Component: MessageScrollerPage,
      },
      {
        id: "attachment",
        title: "Attachment",
        description: "A file or an image",
        Component: AttachmentPage,
      },
      {
        id: "marker",
        title: "Marker",
        description: "A divider or a status line",
        Component: MarkerPage,
      },
      { id: "trace", title: "Trace", description: "The steps of an agent", Component: TracePage },
      {
        id: "code-block",
        title: "Code block",
        description: "Code with a copy button",
        Component: CodeBlockPage,
      },
      {
        id: "questionnaire",
        title: "Questionnaire",
        description: "A few questions in a row",
        Component: QuestionnairePage,
      },
    ],
  },
  {
    title: "Utilities",
    pages: [
      {
        id: "direction",
        title: "Direction",
        description: "Right-to-left text",
        Component: DirectionPage,
      },
      {
        id: "ui-labels",
        title: "Ui labels",
        description: "Texts the components render, translated",
        Component: UiLabelsPage,
      },
    ],
  },
];

export const componentPages: ComponentPage[] = componentGroups.flatMap((group) => group.pages);

/** Larger compositions that put several components together with fake data. */
export const blockPages: BlockPage[] = [
  {
    id: "block-console",
    title: "Console app",
    description:
      "Overview, list, record, form and settings of an admin app, and the sizes they use.",
    icon: DashboardSquare01Icon,
    Component: ConsolePage,
  },
  {
    id: "block-chat",
    title: "Chat conversation",
    description: "Message, bubble, attachment, marker, message scroller and spinner.",
    icon: Message01Icon,
    Component: ChatPage,
  },
  {
    id: "block-trace",
    title: "Agent run log",
    description: "Trace lines and collapsible details for each step of a run.",
    icon: WorkflowSquare02Icon,
    Component: TraceBlockPage,
  },
  {
    id: "block-code",
    title: "Code with copy",
    description: "Code blocks in tabs, each with a copy button.",
    icon: SourceCodeIcon,
    Component: CodePage,
  },
  {
    id: "block-settings",
    title: "Settings form",
    description: "Field, input group, select, switch, slider and tabs.",
    icon: Settings01Icon,
    Component: SettingsPage,
  },
  {
    id: "block-flows",
    title: "Dialog and sheet flow",
    description: "A confirm dialog and a sheet form that change one list.",
    icon: Layout01Icon,
    Component: FlowsPage,
  },
  {
    id: "block-modals",
    title: "Modals from code",
    description: "better-modal: await a confirm dialog or a rename sheet from a handler.",
    icon: BlocksIcon,
    Component: ModalsPage,
  },
];
