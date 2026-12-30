import { useState } from "react";
import { Home03Icon } from "@pp-techs/bb-ui/icons";
import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellHeaderActions,
  AppShellMain,
  AppShellSidebar,
} from "@pp-techs/bb-ui/components/app-shell";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@pp-techs/bb-ui/components/sidebar";
import { cn } from "@pp-techs/bb-ui/lib/utils";

import { AppShellFrame } from "./frames/app-shell";
import { ConsoleFrame, consoleFrame } from "./frames/console";
import { DensityToggle } from "./components/density-toggle";
import { ThemeToggle } from "./components/theme-toggle";
import { useHashPage } from "./lib/use-hash-page";
import { blockPages, componentGroups, componentPages, guidePages, type NavPage } from "./nav";
import { OverviewPage } from "./pages/overview";

function NavGroup({
  label,
  pages,
  activeId,
}: {
  label: string;
  pages: (NavPage & { icon?: React.ComponentType<{ className?: string }> })[];
  activeId: string;
}) {
  const { isMobile, setOpenMobile } = useSidebar();
  if (pages.length === 0) return null;
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {pages.map((page) => (
            <SidebarMenuItem key={page.id}>
              <SidebarMenuButton
                isActive={activeId === page.id}
                render={<a href={`#/${page.id}`} />}
                onClick={() => isMobile && setOpenMobile(false)}
              >
                {page.icon ? <page.icon /> : null}
                <span>{page.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function App() {
  const [hash, navigate] = useHashPage();
  const [filter, setFilter] = useState("");
  // Shown alone, inside the frames of their pages.
  if (hash === "frame-app-shell") return <AppShellFrame />;
  if (hash.startsWith(consoleFrame)) {
    return <ConsoleFrame path={hash.slice(consoleFrame.length + 1)} navigate={navigate} />;
  }
  const page = [...guidePages, ...componentPages, ...blockPages].find(
    (candidate) => candidate.id === hash,
  );
  const Page = page?.Component ?? OverviewPage;
  const named = <T extends NavPage>(pages: T[]) =>
    pages.filter(({ title }) => title.toLowerCase().includes(filter.trim().toLowerCase()));
  const groups = [
    { title: "Guide", pages: guidePages },
    ...componentGroups,
    { title: "Blocks", pages: blockPages },
  ].map(({ title, pages }) => ({ title, pages: named<NavPage>(pages) }));

  return (
    <AppShell>
      {/* Component names have no icons, so this sidebar slides away instead of folding to icons. */}
      <AppShellSidebar collapsible="offcanvas">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" isActive={!page} render={<a href="#/" />}>
                <Home03Icon />
                <span className="flex flex-col leading-tight">
                  <span className="font-medium">bb-ui</span>
                  <span className="text-xs text-muted-foreground">Component overview</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarInput
            type="search"
            aria-label="Filter pages"
            placeholder="Filter pages"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          />
        </SidebarHeader>
        <SidebarContent>
          {groups.map((group) => (
            <NavGroup key={group.title} label={group.title} pages={group.pages} activeId={hash} />
          ))}
          {groups.every((group) => group.pages.length === 0) && (
            <p className="px-4 py-2 text-sm text-muted-foreground">No page found.</p>
          )}
        </SidebarContent>
        <SidebarRail />
      </AppShellSidebar>
      <AppShellMain>
        <AppShellHeader>
          <h1 className="text-sm font-medium">{page?.title ?? "Overview"}</h1>
          <AppShellHeaderActions>
            <DensityToggle />
            <ThemeToggle />
          </AppShellHeaderActions>
        </AppShellHeader>
        {/* Pages of text and demos stay narrow; the two galleries use the room. */}
        <AppShellContent
          className={cn("max-w-4xl gap-8", (!page || hash === "guide-icons") && "max-w-6xl")}
        >
          <Page key={page?.id ?? "overview"} />
        </AppShellContent>
      </AppShellMain>
    </AppShell>
  );
}
