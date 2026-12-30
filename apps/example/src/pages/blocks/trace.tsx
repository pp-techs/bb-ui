import { useEffect, useState } from "react";
import { CheckIcon, Clock01Icon, LoaderIcon, ReloadIcon, XIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import { CodeBlock, CodeBlockContent } from "@pp-techs/bb-ui/components/code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@pp-techs/bb-ui/components/trace";

import { DemoSection } from "../../components/demo-section";
import { traceSteps } from "../../data/trace";

type Status = "done" | "running" | "error" | "pending";

function StatusIcon({ status }: { status: Status }) {
  if (status === "running") return <LoaderIcon className="animate-spin" />;
  if (status === "error") return <XIcon />;
  if (status === "pending") return <Clock01Icon />;
  return <CheckIcon />;
}

export function TracePage() {
  // The index of the step that is running; past the last step the run is over.
  const [progress, setProgress] = useState(traceSteps.length);
  const finished = progress >= traceSteps.length;

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => setProgress((current) => current + 1), 1100);
    return () => clearTimeout(timer);
  }, [progress, finished]);

  return (
    <DemoSection
      title="Agent run log"
      description="Each step of an agent's run is a trace line; finished steps open to show what they did. Replay the run to watch the states change."
      className="flex-col items-stretch gap-5"
    >
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Fix the failing invoice test</span>
        <Badge variant={finished ? "secondary" : "default"}>
          {finished ? "Finished" : "Running"}
        </Badge>
        <Button
          variant="secondary"
          size="sm"
          className="ml-auto"
          disabled={!finished}
          onClick={() => setProgress(0)}
        >
          <ReloadIcon data-icon="inline-start" />
          Replay
        </Button>
      </div>
      <Trace>
        {traceSteps.map((step, index) => {
          const status: Status =
            index > progress
              ? "pending"
              : index === progress
                ? "running"
                : step.fails
                  ? "error"
                  : "done";
          const line = (
            <TraceLine status={status === "done" ? undefined : status}>
              <TraceIcon>
                <StatusIcon status={status} />
              </TraceIcon>
              <TraceTitle>{step.title}</TraceTitle>
              {status !== "pending" && status !== "running" && (
                <TraceDescription>{step.duration}</TraceDescription>
              )}
            </TraceLine>
          );
          if (status === "pending" || status === "running") {
            return <div key={step.id}>{line}</div>;
          }
          return (
            <TraceCollapsible key={step.id} defaultOpen={step.fails}>
              <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <CodeBlock size="sm" variant={step.fails ? "destructive" : "default"}>
                  <CodeBlockContent>{step.detail}</CodeBlockContent>
                </CodeBlock>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          );
        })}
      </Trace>
    </DemoSection>
  );
}
