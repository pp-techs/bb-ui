import { ScrollArea, ScrollBar } from "@pp-techs/bb-ui/components/scroll-area";
import { Separator } from "@pp-techs/bb-ui/components/separator";

import { DemoSection } from "../../components/demo-section";

const tags = Array.from({ length: 30 }, (_, index) => `release-${index + 1}.0`);
const frames = Array.from({ length: 12 }, (_, index) => index + 1);

export function ScrollAreaPage() {
  return (
    <>
      <DemoSection
        title="Scroll area"
        description="A scrollable region with a slim custom scrollbar."
      >
        <ScrollArea className="h-56 w-56 rounded-lg bg-card">
          <div className="p-4">
            <h4 className="mb-3 text-sm font-medium">Tags</h4>
            {tags.map((tag) => (
              <div key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </DemoSection>
      <DemoSection
        title="Horizontal scrolling"
        description="Add a horizontal `ScrollBar` for content wider than the area."
      >
        <ScrollArea className="w-full max-w-md rounded-lg bg-card whitespace-nowrap">
          <div className="flex w-max gap-3 p-4">
            {frames.map((frame) => (
              <div
                key={frame}
                className="flex h-24 w-32 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground"
              >
                Frame {frame}
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </DemoSection>
    </>
  );
}
