import { HomeIcon } from "lucide-react";
import { Separator } from "@pp-techs/bb-ui/components/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@pp-techs/bb-ui/components/sidebar";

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
  const [hash] = useHashPage();
  const page = [...guidePages, ...componentPages, ...blockPages].find(
    (candidate) => candidate.id === hash,
  );
  const Page = page?.Component ?? OverviewPage;

  return (
    <SidebarProvider>
      <Sidebar>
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
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-10 flex h-12 shrink-0 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur">
          <SidebarTrigger />
          <Separator
            orientation="vertical"
            className="mx-1 data-vertical:h-4 data-vertical:self-center"
          />
          <h1 className="text-sm font-medium">{page?.title ?? "Overview"}</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-4xl min-w-0 flex-col gap-8 p-6">
          <Page key={page?.id ?? "overview"} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
