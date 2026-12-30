import { CheckIcon, WorkflowSquare02Icon } from "@pp-techs/bb-ui/icons";
import { Marker, MarkerContent, MarkerIcon } from "@pp-techs/bb-ui/components/marker";

import { DemoSection } from "../../components/demo-section";

export function MarkerPage() {
  return (
    <DemoSection
      title="Marker"
      description="A quiet line in a conversation: a date, an event or a status."
      className="flex-col items-stretch gap-5"
    >
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <CheckIcon />
        </MarkerIcon>
        <MarkerContent>Ada marked this conversation as resolved</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <WorkflowSquare02Icon />
        </MarkerIcon>
        <MarkerContent>
          Deployed <a href="#/marker">build 482</a> to production
        </MarkerContent>
      </Marker>
    </DemoSection>
  );
}
