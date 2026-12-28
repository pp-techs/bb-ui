import { InboxIcon, PlusIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@pp-techs/bb-ui/components/empty";

import { DemoSection } from "../../components/demo-section";

export function EmptyPage() {
  return (
    <DemoSection
      title="Empty"
      description="A placeholder for a screen with nothing to show yet, with an icon and a next step."
    >
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No messages yet</EmptyTitle>
          <EmptyDescription>
            When someone writes to you, the conversation shows up here.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>
            <PlusIcon data-icon="inline-start" />
            New message
          </Button>
        </EmptyContent>
      </Empty>
    </DemoSection>
  );
}
