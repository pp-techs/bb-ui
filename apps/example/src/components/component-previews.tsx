import type { ReactNode } from "react";
import {
  BoldIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  FileTextIcon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  LanguagesIcon,
  Edit03Icon,
  PlusIcon,
  Search01Icon,
  Settings01Icon,
  TrashIcon,
  UnderlineIcon,
  UsersIcon,
  XIcon,
} from "@pp-techs/bb-ui/icons";
import { Avatar, AvatarFallback, AvatarGroup } from "@pp-techs/bb-ui/components/avatar";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Bubble, BubbleContent } from "@pp-techs/bb-ui/components/bubble";
import { Button } from "@pp-techs/bb-ui/components/button";
import { ButtonGroup } from "@pp-techs/bb-ui/components/button-group";
import { Checkbox } from "@pp-techs/bb-ui/components/checkbox";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pp-techs/bb-ui/components/input-group";
import { Kbd, KbdGroup } from "@pp-techs/bb-ui/components/kbd";
import { Marker, MarkerContent } from "@pp-techs/bb-ui/components/marker";
import { Progress } from "@pp-techs/bb-ui/components/progress";
import { RadioGroup, RadioGroupItem } from "@pp-techs/bb-ui/components/radio-group";
import { Separator } from "@pp-techs/bb-ui/components/separator";
import { Skeleton } from "@pp-techs/bb-ui/components/skeleton";
import { Slider } from "@pp-techs/bb-ui/components/slider";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";
import { Switch } from "@pp-techs/bb-ui/components/switch";
import { Tabs, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";
import { Textarea } from "@pp-techs/bb-ui/components/textarea";
import { Toggle } from "@pp-techs/bb-ui/components/toggle";
import { ToggleGroup, ToggleGroupItem } from "@pp-techs/bb-ui/components/toggle-group";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@pp-techs/bb-ui/components/trace";
import { cn } from "@pp-techs/bb-ui/lib/utils";

/** A grey line that stands for text. */
function Line({ className }: { className?: string }) {
  return <span className={cn("block h-1.5 w-full rounded-full bg-foreground/15", className)} />;
}

/** A floating layer as it looks when open; the real ones need a trigger and a portal. */
function Layer({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("w-40 rounded-xl bg-popover p-1.5 text-sm shadow-md", className)}>
      {children}
    </div>
  );
}

function Row({ active, children }: { active?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex h-7 items-center gap-2 rounded-md px-2 [&_svg]:size-4",
        active && "bg-accent",
      )}
    >
      {children}
    </div>
  );
}

/** A small window; `className` places what lies over it. */
function Page({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-lg border bg-background">
      <div className={cn("absolute inset-0", className)}>{children}</div>
    </div>
  );
}

const field = (text: string, icon: ReactNode = <ChevronDownIcon className="size-4" />) => (
  <div className="flex h-7 w-40 items-center justify-between rounded-md bg-input px-2.5 text-sm">
    {text}
    <span className="text-muted-foreground">{icon}</span>
  </div>
);

const dialog = (actions: ReactNode) => (
  <Page className="flex items-center justify-center bg-overlay/20">
    <div className="flex w-32 flex-col gap-2 rounded-lg bg-card p-2.5 shadow-md">
      <Line className="w-2/3 bg-foreground/40" />
      <Line />
      <div className="mt-1 flex justify-end gap-1">{actions}</div>
    </div>
  </Page>
);
const pill = (className: string) => <span className={cn("h-3 w-8 rounded-sm", className)} />;

const bars = [40, 65, 50, 90, 70];

/** What a component looks like, for its card on the overview. Shown inert, so nothing here acts. */
export const componentPreviews: Record<string, ReactNode> = {
  button: (
    <>
      <Button>Save</Button>
      <Button variant="secondary">Cancel</Button>
    </>
  ),
  "button-group": (
    <ButtonGroup>
      <Button variant="secondary">Day</Button>
      <Button variant="secondary">Week</Button>
      <Button variant="secondary">Month</Button>
    </ButtonGroup>
  ),
  toggle: (
    <Toggle defaultPressed>
      <BoldIcon /> Bold
    </Toggle>
  ),
  "toggle-group": (
    <ToggleGroup defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  field: (
    <div className="flex w-40 flex-col gap-1.5">
      <span className="text-sm font-medium">Name</span>
      <Input readOnly value="Ada" aria-label="Name" />
      <span className="text-xs text-muted-foreground">Shown to your team</span>
    </div>
  ),
  label: <span className="text-sm font-medium">Email address</span>,
  input: <Input readOnly placeholder="Project name" aria-label="Project name" className="w-40" />,
  textarea: (
    <Textarea readOnly placeholder="Write a note" aria-label="Note" className="h-16 w-40" />
  ),
  "input-group": (
    <InputGroup className="w-40">
      <InputGroupAddon>
        <Search01Icon />
      </InputGroupAddon>
      <InputGroupInput readOnly placeholder="Search" aria-label="Search" />
    </InputGroup>
  ),
  "input-otp": (
    <div className="flex gap-1.5 text-sm">
      {["4", "8", "1", ""].map((digit, index) => (
        <span
          key={index}
          className="flex size-8 items-center justify-center rounded-md bg-input tabular-nums"
        >
          {digit}
        </span>
      ))}
    </div>
  ),
  select: field("Vietnam"),
  "native-select": field("English"),
  combobox: (
    <Layer>
      <div className="mb-1 flex h-7 items-center rounded-md bg-input px-2">Vi</div>
      <Row active>Vietnam</Row>
    </Layer>
  ),
  checkbox: (
    <span className="flex items-center gap-2 text-sm">
      <Checkbox defaultChecked aria-label="Remember me" /> Remember me
    </span>
  ),
  "radio-group": (
    <RadioGroup defaultValue="a" className="w-auto text-sm">
      <span className="flex items-center gap-2">
        <RadioGroupItem value="a" aria-label="Monthly" /> Monthly
      </span>
      <span className="flex items-center gap-2">
        <RadioGroupItem value="b" aria-label="Yearly" /> Yearly
      </span>
    </RadioGroup>
  ),
  switch: <Switch defaultChecked aria-label="Notifications" />,
  slider: <Slider defaultValue={[60]} aria-label="Volume" className="w-40" />,
  calendar: (
    <div className="grid grid-cols-7 gap-0.5 text-center text-2xs tabular-nums">
      {Array.from({ length: 28 }, (_, index) => (
        <span
          key={index}
          className={cn(
            "flex size-5 items-center justify-center rounded-sm",
            index === 16 && "bg-primary text-primary-foreground",
          )}
        >
          {index + 1}
        </span>
      ))}
    </div>
  ),
  "dropdown-menu": (
    <Layer>
      <Row active>
        <Edit03Icon /> Rename
      </Row>
      <Row>
        <CopyIcon /> Duplicate
      </Row>
      <Row>
        <TrashIcon /> Delete
      </Row>
    </Layer>
  ),
  "context-menu": (
    <Layer>
      <Row>Back</Row>
      <Row active>Reload</Row>
      <Row>
        More tools <ChevronRightIcon className="ml-auto" />
      </Row>
    </Layer>
  ),
  menubar: (
    <div className="flex h-7 rounded-md bg-track p-px text-sm">
      {["File", "Edit", "View"].map((name, index) => (
        <span
          key={name}
          className={cn(
            "flex items-center rounded-(--radius-inner) px-2.5",
            index === 0 && "bg-raised ring-1 ring-foreground/5",
          )}
        >
          {name}
        </span>
      ))}
    </div>
  ),
  command: (
    <Layer className="w-44">
      <div className="mb-1 flex h-7 items-center gap-2 rounded-md bg-input px-2 text-muted-foreground">
        <Search01Icon className="size-4" /> Search
      </div>
      <Row active>
        <Settings01Icon /> Settings
      </Row>
    </Layer>
  ),
  dialog: dialog(
    <>
      {pill("bg-secondary-hover")}
      {pill("bg-primary")}
    </>,
  ),
  "alert-dialog": dialog(
    <>
      {pill("bg-secondary-hover")}
      {pill("bg-destructive/70")}
    </>,
  ),
  sheet: (
    <Page className="bg-overlay/20">
      <div className="absolute inset-y-1 right-1 flex w-20 flex-col gap-2 rounded-md bg-card p-2.5 shadow-md">
        <Line className="w-2/3 bg-foreground/40" />
        <Line />
        <Line />
      </div>
    </Page>
  ),
  drawer: (
    <Page className="bg-overlay/20">
      <div className="absolute inset-x-6 bottom-0 flex flex-col items-center gap-2 rounded-t-lg bg-card p-2.5 pb-4 shadow-md">
        <Line className="h-1 w-8" />
        <Line className="w-2/3 bg-foreground/40" />
        <Line />
      </div>
    </Page>
  ),
  popover: (
    <div className="flex flex-col items-center gap-1.5">
      <Button variant="secondary">Share</Button>
      <Layer className="flex w-36 flex-col gap-2 p-3">
        <Line className="w-2/3 bg-foreground/40" />
        <Line />
      </Layer>
    </div>
  ),
  "hover-card": (
    <Layer className="flex w-44 items-center gap-2.5 p-3">
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <span className="flex flex-1 flex-col gap-2">
        <Line className="w-2/3 bg-foreground/40" />
        <Line />
      </span>
    </Layer>
  ),
  tooltip: (
    <span className="rounded-sm bg-foreground px-2 py-1 text-xs text-background">
      Copy the link
    </span>
  ),
  tabs: (
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">Overview</TabsTrigger>
        <TabsTrigger value="b">Files</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  breadcrumb: (
    <span className="flex items-center gap-1.5 text-sm">
      <span className="text-muted-foreground">Acme</span>
      <ChevronRightIcon className="size-3.5 text-muted-foreground" />
      People
    </span>
  ),
  pagination: (
    <span className="flex items-center gap-1 text-sm">
      <ChevronLeftIcon className="size-4" />
      <span className="flex size-7 items-center justify-center rounded-md bg-secondary">1</span>
      <span className="flex size-7 items-center justify-center">2</span>
      <span className="flex size-7 items-center justify-center">3</span>
      <ChevronRightIcon className="size-4" />
    </span>
  ),
  "navigation-menu": (
    <span className="flex items-center gap-1 text-sm">
      <span className="flex h-7 items-center gap-1 rounded-md bg-accent px-2.5">
        Products <ChevronDownIcon className="size-3 rotate-180" />
      </span>
      <span className="px-2.5">Docs</span>
    </span>
  ),
  "app-shell": (
    <Page className="flex bg-sidebar p-1">
      <div className="flex w-12 flex-col gap-2 p-1.5">
        <Line className="bg-foreground/40" />
        <Line />
        <Line />
      </div>
      <div className="flex flex-1 flex-col gap-2 rounded-md bg-background p-2 shadow-md">
        <Line className="w-1/2 bg-foreground/40" />
        <Line />
        <Line />
      </div>
    </Page>
  ),
  sidebar: (
    <div className="flex w-36 flex-col gap-0.5 rounded-lg bg-sidebar p-1.5 text-sm">
      <Row active>
        <Home03Icon /> Home
      </Row>
      <Row>
        <UsersIcon /> People
      </Row>
      <Row>
        <Settings01Icon /> Settings
      </Row>
    </div>
  ),
  "page-header": (
    <div className="flex w-44 items-center justify-between">
      <span className="flex flex-col">
        <span className="font-heading text-base font-medium">Members</span>
        <span className="text-xs text-muted-foreground">14 people</span>
      </span>
      <Button>Invite</Button>
    </div>
  ),
  card: (
    <div className="flex w-36 flex-col gap-2.5 rounded-lg bg-card p-4 shadow-md">
      <Line className="w-2/3 bg-foreground/40" />
      <Line />
      <Line />
    </div>
  ),
  accordion: (
    <div className="flex w-40 flex-col text-sm">
      {["Shipping", "Returns", "Payment"].map((name) => (
        <span
          key={name}
          className="flex h-8 items-center justify-between border-b last:border-none"
        >
          {name} <ChevronDownIcon className="size-4 text-muted-foreground" />
        </span>
      ))}
    </div>
  ),
  collapsible: (
    <div className="flex w-40 flex-col gap-2 text-sm">
      <span className="flex items-center justify-between">
        Details <ChevronDownIcon className="size-4 rotate-180 text-muted-foreground" />
      </span>
      <Line />
      <Line className="w-2/3" />
    </div>
  ),
  resizable: (
    <Page className="flex">
      <div className="w-2/5" />
      <div className="relative w-px bg-border">
        <span className="absolute top-1/2 left-1/2 h-6 w-1 -translate-1/2 rounded-full bg-foreground/30" />
      </div>
    </Page>
  ),
  "scroll-area": (
    <Page className="flex flex-col gap-2.5 p-3 pr-5">
      <Line />
      <Line />
      <Line className="w-2/3" />
      <Line />
      <Line />
      <Line />
      <span className="absolute top-2 right-1.5 h-10 w-1.5 rounded-full bg-foreground/25" />
    </Page>
  ),
  separator: (
    <div className="flex w-36 flex-col gap-3">
      <Line />
      <Separator />
      <Line />
    </div>
  ),
  "aspect-ratio": (
    <div className="flex aspect-video w-36 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">
      16:9
    </div>
  ),
  item: (
    <div className="flex w-44 items-center gap-2.5 text-sm">
      <Folder01Icon className="size-5" />
      <span className="flex flex-1 flex-col">
        Reports <span className="text-xs text-muted-foreground">12 files</span>
      </span>
      <ChevronRightIcon className="size-4 text-muted-foreground" />
    </div>
  ),
  table: (
    <div className="flex w-44 flex-col">
      {[0, 1, 2, 3].map((row) => (
        <span key={row} className="flex h-6 items-center gap-4 border-b last:border-none">
          <Line className={row === 0 ? "bg-foreground/40" : undefined} />
          <Line className={row === 0 ? "bg-foreground/40" : undefined} />
          <Line className={cn("w-1/2", row === 0 && "bg-foreground/40")} />
        </span>
      ))}
    </div>
  ),
  chart: (
    <div className="flex h-20 items-end gap-2">
      {bars.map((height) => (
        <span
          key={height}
          className="w-5 rounded-t-sm bg-chart-1"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  ),
  avatar: (
    <AvatarGroup>
      {["AL", "GH", "DK"].map((name) => (
        <Avatar key={name}>
          <AvatarFallback>{name}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  ),
  badge: (
    <>
      <Badge variant="success">Active</Badge>
      <Badge variant="secondary">Draft</Badge>
    </>
  ),
  kbd: (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  carousel: (
    <span className="flex items-center gap-2">
      <ChevronLeftIcon className="size-4 text-muted-foreground" />
      <span className="flex h-20 w-28 items-center justify-center rounded-lg bg-muted text-sm">
        1 / 5
      </span>
      <ChevronRightIcon className="size-4 text-muted-foreground" />
    </span>
  ),
  alert: (
    <div className="flex w-44 gap-2 rounded-lg bg-info-subtle p-3 text-sm text-info">
      <InfoIcon className="size-5 shrink-0" /> A new version is ready
    </div>
  ),
  sonner: (
    <Layer className="flex w-40 items-center gap-2 px-3 py-2.5">
      <CheckIcon className="size-4 text-success" /> Changes saved
    </Layer>
  ),
  progress: <Progress value={60} aria-label="Upload" className="w-40" />,
  spinner: <Spinner className="size-6" />,
  skeleton: (
    <div className="flex w-40 items-center gap-3">
      <Skeleton className="size-9 rounded-full" />
      <span className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </span>
    </div>
  ),
  empty: (
    <span className="flex flex-col items-center gap-1.5 text-sm">
      <InboxIcon className="size-6 text-muted-foreground" /> No messages yet
    </span>
  ),
  message: (
    <div className="flex w-44 items-end gap-2">
      <Avatar size="sm">
        <AvatarFallback>A</AvatarFallback>
      </Avatar>
      <span className="flex flex-1 flex-col gap-1 text-xs text-muted-foreground">
        Assistant
        <span className="rounded-lg bg-muted p-3">
          <Line />
        </span>
      </span>
    </div>
  ),
  bubble: (
    <div className="flex w-44 flex-col gap-1.5">
      <Bubble variant="secondary">
        <BubbleContent>Hello</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Hi, Ada</BubbleContent>
      </Bubble>
    </div>
  ),
  "message-scroller": (
    <Page className="flex flex-col gap-2 p-2.5">
      <span className="h-5 w-2/3 rounded-md bg-muted" />
      <span className="h-5 w-1/2 self-end rounded-md bg-primary" />
      <span className="h-5 w-3/4 rounded-md bg-muted" />
      <span className="absolute bottom-1.5 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full bg-popover shadow-md">
        <ChevronDownIcon className="size-3.5" />
      </span>
    </Page>
  ),
  attachment: (
    <div className="flex w-44 items-center gap-2 rounded-lg border bg-card p-2 text-sm">
      <span className="flex size-9 items-center justify-center rounded-sm bg-muted">
        <FileTextIcon className="size-4" />
      </span>
      <span className="flex flex-1 flex-col text-xs">
        report.pdf <span className="text-muted-foreground">240 KB</span>
      </span>
      <XIcon className="size-4" />
    </div>
  ),
  marker: (
    <Marker variant="separator" className="w-44">
      <MarkerContent>Today</MarkerContent>
    </Marker>
  ),
  trace: (
    <Trace className="w-40">
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Read the file</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <XIcon />
        </TraceIcon>
        <TraceTitle>Type check failed</TraceTitle>
      </TraceLine>
    </Trace>
  ),
  "code-block": (
    <div className="flex w-44 flex-col gap-2 rounded-lg bg-muted p-3 font-mono text-xs">
      <span className="flex justify-between text-muted-foreground">
        app.ts <CopyIcon className="size-3.5" />
      </span>
      <span>const total = 3;</span>
    </div>
  ),
  questionnaire: (
    <div className="flex w-44 flex-col gap-1.5 text-sm">
      <span className="flex h-8 items-center gap-2 rounded-lg bg-secondary-hover px-3">
        <span className="size-3 rounded-full border-4 border-primary" /> Small team
      </span>
      <span className="flex h-8 items-center gap-2 rounded-lg bg-input px-3">
        <span className="size-3 rounded-full bg-foreground/12" /> Company
      </span>
    </div>
  ),
  direction: (
    <div dir="rtl" className="flex items-center gap-2 text-sm">
      <PlusIcon className="size-4" /> مشروع جديد
    </div>
  ),
  "ui-labels": <LanguagesIcon className="size-7 text-muted-foreground" />,
};
