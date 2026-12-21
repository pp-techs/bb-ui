import { DemoSection } from "../../components/demo-section";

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

export function AppShellPage() {
  return (
    <>
      <DemoSection
        title="App shell"
        description="The frame of every PP console app, and of this page: an inset sidebar that folds to icons, a 3rem top bar with the sidebar toggle, and one scrolling content area capped at max-w-6xl."
        className="block"
      >
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed">{usage}</pre>
      </DemoSection>
      <DemoSection
        title="Content width"
        description='`AppShellContent width="default"` (max-w-6xl) for forms and settings, `"wide"` for tables with many columns, `"full"` for boards and editors.'
        className="flex-col items-start gap-2"
      >
        <div className="h-6 w-full max-w-6xl rounded-md bg-muted" />
        <div className="h-6 w-full rounded-md bg-muted" />
      </DemoSection>
    </>
  );
}
