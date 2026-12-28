import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@pp-techs/bb-ui/components/message-scroller";

import { DemoSection } from "../../components/demo-section";

const lines = Array.from({ length: 24 }, (_, index) => `Log line ${index + 1}`);

export function MessageScrollerPage() {
  return (
    <DemoSection
      title="Message scroller"
      description="A scrolling list that starts at the end and shows a jump button once you scroll up. The Chat block uses it with real messages."
      className="flex-col items-stretch"
    >
      <MessageScrollerProvider defaultScrollPosition="end">
        <MessageScroller className="h-64 rounded-lg bg-card">
          <MessageScrollerViewport className="px-4">
            <MessageScrollerContent className="gap-2 py-4">
              {lines.map((line) => (
                <MessageScrollerItem key={line} className="text-sm text-muted-foreground">
                  {line}
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </DemoSection>
  );
}
