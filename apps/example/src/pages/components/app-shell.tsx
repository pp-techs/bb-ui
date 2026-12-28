import { Button } from "@pp-techs/bb-ui/components/button";
import { ExternalLinkIcon } from "@pp-techs/bb-ui/icons";

import { DemoSection } from "../../components/demo-section";
import { C, GuideTable } from "../../components/guide";

const usage = `<AppShell>
  <AppShellSidebar>
    <SidebarHeader>…brand or organization switcher…</SidebarHeader>
    <SidebarContent>…SidebarGroup / SidebarMenu…</SidebarContent>
    <SidebarFooter>…user menu…</SidebarFooter>
    <SidebarRail />
  </AppShellSidebar>
  <AppShellMain>
    <AppShellHeader>
      <Breadcrumb>…</Breadcrumb>
      <AppShellHeaderActions>…</AppShellHeaderActions>
    </AppShellHeader>
    <AppShellContent>
      <PageHeader title="Members" />
      …
    </AppShellContent>
  </AppShellMain>
</AppShell>`;

const frame = "#/frame-app-shell";

export function AppShellPage() {
  return (
    <>
      <DemoSection
        title="App shell"
        description="The frame of every PP console app: an inset sidebar that folds to icons, a 3rem top bar with the sidebar toggle, and one scrolling content area. This one is live; fold it with the button in its top bar."
        className="flex-col items-stretch"
      >
        <iframe
          title="App shell on a desktop"
          src={frame}
          className="h-[32rem] w-full rounded-lg border"
        />
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          nativeButton={false}
          render={<a href={frame} target="_blank" rel="noreferrer" />}
        >
          <ExternalLinkIcon data-icon="inline-start" />
          Open it in a full window
        </Button>
      </DemoSection>
      <DemoSection
        title="On a phone"
        description="Below 768px the sidebar becomes a sheet that opens from the same button."
      >
        <iframe
          title="App shell on a phone"
          src={frame}
          className="h-[36rem] w-[375px] max-w-full rounded-lg border"
        />
      </DemoSection>
      <DemoSection title="Parts" description="How the parts nest." className="block">
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed">{usage}</pre>
      </DemoSection>
      <DemoSection
        title="Content width"
        description="The `width` of `AppShellContent` caps the page."
        className="block"
      >
        <GuideTable
          head={["width", "Widest", "For"]}
          rows={[
            [<C key="d">default</C>, "72rem (max-w-6xl)", "Forms and settings"],
            [<C key="w">wide</C>, "96rem (max-w-screen-2xl)", "Tables with many columns"],
            [<C key="f">full</C>, "No limit", "Boards and editors"],
          ]}
        />
      </DemoSection>
    </>
  );
}
