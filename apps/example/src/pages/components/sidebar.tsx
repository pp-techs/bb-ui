import { SidebarLeftIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Kbd, KbdGroup } from "@pp-techs/bb-ui/components/kbd";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarTrigger,
  useSidebar,
} from "@pp-techs/bb-ui/components/sidebar";

import { DemoSection } from "../../components/demo-section";

function SidebarState() {
  const { state, open, isMobile, setOpen, toggleSidebar } = useSidebar();
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        State
        <Badge variant="secondary">{state}</Badge>
        {isMobile ? <Badge variant="outline">mobile sheet</Badge> : null}
      </div>
      <div className="flex basis-full flex-wrap items-center gap-3">
        <SidebarTrigger />
        <Button variant="secondary" onClick={toggleSidebar}>
          <SidebarLeftIcon data-icon="inline-start" />
          Toggle
        </Button>
        <Button variant="secondary" onClick={() => setOpen(!open)} disabled={isMobile}>
          {open ? "Collapse" : "Expand"}
        </Button>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>B</Kbd>
        </KbdGroup>
      </div>
    </>
  );
}

export function SidebarPage() {
  return (
    <>
      <DemoSection
        title="Sidebar"
        description="This page is the demo: the app shell around it is the package's Sidebar, with two groups and a trigger."
      >
        <SidebarState />
      </DemoSection>
      <DemoSection
        title="Sidebar menu skeleton"
        description="A loading placeholder for menu rows; the width of each row varies."
        className="max-w-xs flex-col items-stretch"
      >
        <SidebarMenu>
          {[0, 1, 2].map((index) => (
            <SidebarMenuItem key={index}>
              <SidebarMenuSkeleton showIcon />
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </DemoSection>
    </>
  );
}
