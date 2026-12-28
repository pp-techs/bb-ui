import {
  BellIcon,
  BuildingIcon,
  ChevronsUpDownIcon,
  DashboardIcon,
  ReceiptIcon,
  SettingsIcon,
  UsersIcon,
} from "@pp-techs/bb-ui/icons";
import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellHeaderActions,
  AppShellMain,
  AppShellSidebar,
} from "@pp-techs/bb-ui/components/app-shell";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@pp-techs/bb-ui/components/breadcrumb";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@pp-techs/bb-ui/components/sidebar";

import { ThemeToggle } from "../../components/theme-toggle";
import { people } from "../../data/people";
import { DetailPage } from "./detail";
import { FormPage } from "./form";
import { ListPage } from "./list";
import { OverviewPage } from "./overview";
import { SettingsPage } from "./settings";

export const consoleFrame = "frame-console";

const nav = [
  { id: "overview", title: "Overview", icon: DashboardIcon },
  { id: "people", title: "People", icon: UsersIcon },
  { id: "request", title: "New request", icon: ReceiptIcon },
  { id: "settings", title: "Settings", icon: SettingsIcon },
];

/** A small HR console with the five kinds of page a console app is made of. `path` is what follows `#/frame-console/`. */
export function ConsoleFrame({ path, navigate }: { path: string; navigate: (id: string) => void }) {
  const [section, record] = path.split("/");
  const current = nav.find((item) => item.id === section) ?? nav[0];
  const person = section === "people" && people.find((p) => p.id === record);
  const href = (id: string) => `#/${consoleFrame}/${id}`;

  return (
    <AppShell>
      <AppShellSidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground [--icon-accent:currentColor]">
                  <BuildingIcon />
                </span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate font-medium">Acme</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {people.length} people
                  </span>
                </span>
                <ChevronsUpDownIcon className="text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Company</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={item === current}
                      render={<a href={href(item.id)} />}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </AppShellSidebar>
      <AppShellMain>
        <AppShellHeader>
          <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap">
              <BreadcrumbItem>
                <BreadcrumbLink href={href("overview")}>Acme</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{current.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <AppShellHeaderActions>
            <ThemeToggle />
            <Button variant="ghost" size="icon-sm" aria-label="Notifications">
              <BellIcon />
            </Button>
          </AppShellHeaderActions>
        </AppShellHeader>
        <AppShellContent key={path}>
          {current.id === "overview" && <OverviewPage />}
          {current.id === "people" &&
            (person ? (
              <DetailPage person={person} />
            ) : (
              <ListPage onOpen={(id) => navigate(`${consoleFrame}/people/${id}`)} />
            ))}
          {current.id === "request" && <FormPage />}
          {current.id === "settings" && <SettingsPage />}
        </AppShellContent>
      </AppShellMain>
    </AppShell>
  );
}
