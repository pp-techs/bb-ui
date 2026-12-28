import type { ComponentType } from "react";
import {
  BlocksIcon,
  CodeIcon,
  DashboardIcon,
  LayoutIcon,
  MessageIcon,
  SettingsIcon,
  WorkflowIcon,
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

/** One page per component of the package, in alphabetical order. */
export const componentPages: NavPage[] = [
  { id: "accordion", title: "Accordion", Component: AccordionPage },
  { id: "alert", title: "Alert", Component: AlertPage },
  { id: "alert-dialog", title: "Alert dialog", Component: AlertDialogPage },
  { id: "app-shell", title: "App shell", Component: AppShellPage },
  { id: "aspect-ratio", title: "Aspect ratio", Component: AspectRatioPage },
  { id: "attachment", title: "Attachment", Component: AttachmentPage },
  { id: "avatar", title: "Avatar", Component: AvatarPage },
  { id: "badge", title: "Badge", Component: BadgePage },
  { id: "breadcrumb", title: "Breadcrumb", Component: BreadcrumbPage },
  { id: "bubble", title: "Bubble", Component: BubblePage },
  { id: "button", title: "Button", Component: ButtonPage },
  { id: "button-group", title: "Button group", Component: ButtonGroupPage },
  { id: "calendar", title: "Calendar", Component: CalendarPage },
  { id: "card", title: "Card", Component: CardPage },
  { id: "carousel", title: "Carousel", Component: CarouselPage },
  { id: "chart", title: "Chart", Component: ChartPage },
  { id: "checkbox", title: "Checkbox", Component: CheckboxPage },
  { id: "code-block", title: "Code block", Component: CodeBlockPage },
  { id: "collapsible", title: "Collapsible", Component: CollapsiblePage },
  { id: "combobox", title: "Combobox", Component: ComboboxPage },
  { id: "command", title: "Command", Component: CommandPage },
  { id: "context-menu", title: "Context menu", Component: ContextMenuPage },
  { id: "dialog", title: "Dialog", Component: DialogPage },
  { id: "direction", title: "Direction", Component: DirectionPage },
  { id: "drawer", title: "Drawer", Component: DrawerPage },
  { id: "dropdown-menu", title: "Dropdown menu", Component: DropdownMenuPage },
  { id: "empty", title: "Empty", Component: EmptyPage },
  { id: "field", title: "Field", Component: FieldPage },
  { id: "hover-card", title: "Hover card", Component: HoverCardPage },
  { id: "input", title: "Input", Component: InputPage },
  { id: "input-group", title: "Input group", Component: InputGroupPage },
  { id: "input-otp", title: "Input OTP", Component: InputOtpPage },
  { id: "item", title: "Item", Component: ItemPage },
  { id: "kbd", title: "Kbd", Component: KbdPage },
  { id: "label", title: "Label", Component: LabelPage },
  { id: "marker", title: "Marker", Component: MarkerPage },
  { id: "menubar", title: "Menubar", Component: MenubarPage },
  { id: "message", title: "Message", Component: MessagePage },
  { id: "message-scroller", title: "Message scroller", Component: MessageScrollerPage },
  { id: "native-select", title: "Native select", Component: NativeSelectPage },
  { id: "navigation-menu", title: "Navigation menu", Component: NavigationMenuPage },
  { id: "page-header", title: "Page header", Component: PageHeaderPage },
  { id: "pagination", title: "Pagination", Component: PaginationPage },
  { id: "popover", title: "Popover", Component: PopoverPage },
  { id: "progress", title: "Progress", Component: ProgressPage },
  { id: "questionnaire", title: "Questionnaire", Component: QuestionnairePage },
  { id: "radio-group", title: "Radio group", Component: RadioGroupPage },
  { id: "resizable", title: "Resizable", Component: ResizablePage },
  { id: "scroll-area", title: "Scroll area", Component: ScrollAreaPage },
  { id: "select", title: "Select", Component: SelectPage },
  { id: "separator", title: "Separator", Component: SeparatorPage },
  { id: "sheet", title: "Sheet", Component: SheetPage },
  { id: "sidebar", title: "Sidebar", Component: SidebarPage },
  { id: "skeleton", title: "Skeleton", Component: SkeletonPage },
  { id: "slider", title: "Slider", Component: SliderPage },
  { id: "sonner", title: "Sonner", Component: SonnerPage },
  { id: "spinner", title: "Spinner", Component: SpinnerPage },
  { id: "switch", title: "Switch", Component: SwitchPage },
  { id: "table", title: "Table", Component: TablePage },
  { id: "tabs", title: "Tabs", Component: TabsPage },
  { id: "textarea", title: "Textarea", Component: TextareaPage },
  { id: "toggle", title: "Toggle", Component: TogglePage },
  { id: "toggle-group", title: "Toggle group", Component: ToggleGroupPage },
  { id: "tooltip", title: "Tooltip", Component: TooltipPage },
  { id: "trace", title: "Trace", Component: TracePage },
  { id: "ui-labels", title: "Ui labels", Component: UiLabelsPage },
];

/** Larger compositions that put several components together with fake data. */
export const blockPages: BlockPage[] = [
  {
    id: "block-console",
    title: "Console app",
    description:
      "Overview, list, record, form and settings of an admin app, and the sizes they use.",
    icon: DashboardIcon,
    Component: ConsolePage,
  },
  {
    id: "block-chat",
    title: "Chat conversation",
    description: "Message, bubble, attachment, marker, message scroller and spinner.",
    icon: MessageIcon,
    Component: ChatPage,
  },
  {
    id: "block-trace",
    title: "Agent run log",
    description: "Trace lines and collapsible details for each step of a run.",
    icon: WorkflowIcon,
    Component: TraceBlockPage,
  },
  {
    id: "block-code",
    title: "Code with copy",
    description: "Code blocks in tabs, each with a copy button.",
    icon: CodeIcon,
    Component: CodePage,
  },
  {
    id: "block-settings",
    title: "Settings form",
    description: "Field, input group, select, switch, slider and tabs.",
    icon: SettingsIcon,
    Component: SettingsPage,
  },
  {
    id: "block-flows",
    title: "Dialog and sheet flow",
    description: "A confirm dialog and a sheet form that change one list.",
    icon: LayoutIcon,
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
