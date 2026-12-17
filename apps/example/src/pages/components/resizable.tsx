import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@pp-techs/bb-ui/components/resizable";

import { DemoSection } from "../../components/demo-section";

function Pane({ children }: { children: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <span className="text-sm font-medium">{children}</span>
    </div>
  );
}

export function ResizablePage() {
  return (
    <>
      <DemoSection
        title="Resizable"
        description="Panels split a space; drag a handle or focus it and use the arrow keys."
        className="items-stretch"
      >
        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-48 max-w-md rounded-2xl border"
        >
          <ResizablePanel defaultSize="50%" minSize="20%">
            <Pane>One</Pane>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%" minSize="20%">
            <Pane>Two</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </DemoSection>
      <DemoSection
        title="Nested and vertical"
        description="Groups nest to build layouts; a vertical group stacks its panels."
        className="items-stretch"
      >
        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-64 max-w-md rounded-2xl border"
        >
          <ResizablePanel defaultSize="25%" minSize="15%">
            <Pane>Sidebar</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="75%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="30%" minSize="15%">
                <Pane>Header</Pane>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="70%">
                <Pane>Content</Pane>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </DemoSection>
    </>
  );
}
