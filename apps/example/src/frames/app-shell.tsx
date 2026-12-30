import { useState } from "react";
import {
  BellIcon,
  BuildingIcon,
  UnfoldMoreIcon,
  DashboardSquare01Icon,
  Folder01Icon,
  Search01Icon,
  Settings01Icon,
  UserAdd01Icon,
  UsersIcon,
  Wallet01Icon,
} from "@pp-techs/bb-ui/icons";
import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellHeaderActions,
  AppShellMain,
  AppShellSidebar,
} from "@pp-techs/bb-ui/components/app-shell";
import { Avatar, AvatarFallback } from "@pp-techs/bb-ui/components/avatar";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@pp-techs/bb-ui/components/breadcrumb";
import { Button } from "@pp-techs/bb-ui/components/button";
import { PageHeader } from "@pp-techs/bb-ui/components/page-header";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@pp-techs/bb-ui/components/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pp-techs/bb-ui/components/table";

const nav = [
  { title: "Overview", icon: DashboardSquare01Icon },
  { title: "Members", icon: UsersIcon },
  { title: "Projects", icon: Folder01Icon },
  { title: "Wallet and invoices", icon: Wallet01Icon },
  { title: "Settings", icon: Settings01Icon },
];

const members = [
  { name: "Ada Lovelace", initials: "AL", role: "Admin", status: "Active" },
  { name: "Grace Hopper", initials: "GH", role: "Member", status: "Active" },
  { name: "Alan Turing", initials: "AT", role: "Member", status: "Invited" },
];

/** A small console app in the real `AppShell`, the same screen as "App Shell" in Figma. */
export function AppShellFrame() {
  const [active, setActive] = useState("Members");
  return (
    <AppShell>
      <AppShellSidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <BuildingIcon />
                </span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate font-medium">Acme</span>
                  <span className="truncate text-xs text-muted-foreground">24 members</span>
                </span>
                <UnfoldMoreIcon className="text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Organization</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={active === item.title}
                      onClick={() => setActive(item.title)}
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
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate font-medium">Ada Lovelace</span>
                  <span className="truncate text-xs text-muted-foreground">Admin</span>
                </span>
                <UnfoldMoreIcon className="text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </AppShellSidebar>
      <AppShellMain>
        <AppShellHeader>
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap">
              <BreadcrumbItem>
                <BreadcrumbLink href="#/frame-app-shell">Acme</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{active}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <AppShellHeaderActions>
            <Button variant="ghost" size="icon-sm" aria-label="Search">
              <Search01Icon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Notifications">
              <BellIcon />
            </Button>
          </AppShellHeaderActions>
        </AppShellHeader>
        <AppShellContent>
          <PageHeader
            title={active}
            description="People who can sign in to this organization."
            actions={
              <Button>
                <UserAdd01Icon data-icon="inline-start" />
                Invite member
              </Button>
            }
          />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.name}>
                  <TableCell>
                    <span className="flex items-center gap-2.5 font-medium">
                      <Avatar size="sm">
                        <AvatarFallback>{member.initials}</AvatarFallback>
                      </Avatar>
                      {member.name}
                    </span>
                  </TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell>
                    <Badge variant={member.status === "Active" ? "success" : "warning"}>
                      {member.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </AppShellContent>
      </AppShellMain>
    </AppShell>
  );
}
