import { HomeIcon } from "@pp-techs/bb-ui/icons";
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
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@pp-techs/bb-ui/components/sidebar";

import { AppShellFrame } from "./frames/app-shell";
import { ConsoleFrame, consoleFrame } from "./frames/console";
import { DensityToggle } from "./components/density-toggle";
import { ThemeToggle } from "./components/theme-toggle";
import { useHashPage } from "./lib/use-hash-page";
import { blockPages, componentPages, guidePages, type NavPage } from "./nav";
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
  // Shown alone, inside the frames of their pages.
  if (hash === "frame-app-shell") return <AppShellFrame />;
  if (hash.startsWith(consoleFrame)) {
    return <ConsoleFrame path={hash.slice(consoleFrame.length + 1)} navigate={navigate} />;
  }
  const page = [...guidePages, ...componentPages, ...blockPages].find(
    (candidate) => candidate.id === hash,
  );
  const Page = page?.Component ?? OverviewPage;

  return (
    <AppShell>
      {/* Component names have no icons, so this sidebar slides away instead of folding to icons. */}
      <AppShellSidebar collapsible="offcanvas">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" isActive={!page} render={<a href="#/" />}>
                <HomeIcon />
                <span className="flex flex-col leading-tight">
                  <span className="font-medium">bb-ui</span>
                  <span className="text-xs text-muted-foreground">Component overview</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <NavGroup label="Guide" pages={guidePages} activeId={hash} />
          <NavGroup label="Components" pages={componentPages} activeId={hash} />
          <NavGroup label="Blocks" pages={blockPages} activeId={hash} />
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
        <AppShellContent className="max-w-4xl gap-8">
          <Page key={page?.id ?? "overview"} />
        </AppShellContent>
      </AppShellMain>
    </AppShell>
  );
}
