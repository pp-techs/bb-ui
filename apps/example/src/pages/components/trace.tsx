import { CheckIcon, Clock01Icon, LoaderIcon, XIcon } from "@pp-techs/bb-ui/icons";
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@pp-techs/bb-ui/components/trace";

import { DemoSection } from "../../components/demo-section";

export function TracePage() {
  return (
    <DemoSection
      title="Trace"
      description="One line per step of an agent's work; the status sets the colour and a running title shimmers."
      className="flex-col items-stretch"
    >
      <Trace>
        <TraceLine>
          <TraceIcon>
            <CheckIcon />
          </TraceIcon>
          <TraceTitle>Read src/index.ts</TraceTitle>
          <TraceDescription>0.2s</TraceDescription>
        </TraceLine>
        <TraceLine status="running">
          <TraceIcon>
            <LoaderIcon className="animate-spin" />
          </TraceIcon>
          <TraceTitle>Run the test suite</TraceTitle>
        </TraceLine>
        <TraceLine status="error">
          <TraceIcon>
            <XIcon />
          </TraceIcon>
          <TraceTitle>Type check failed</TraceTitle>
          <TraceDescription>3 errors</TraceDescription>
        </TraceLine>
        <TraceLine status="pending">
          <TraceIcon>
            <Clock01Icon />
          </TraceIcon>
          <TraceTitle>Open a pull request</TraceTitle>
        </TraceLine>
      </Trace>
    </DemoSection>
  );
}
