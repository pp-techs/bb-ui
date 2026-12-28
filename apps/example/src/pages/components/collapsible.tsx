import { ChevronsUpDownIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@pp-techs/bb-ui/components/collapsible";

import { DemoSection } from "../../components/demo-section";

const repositories = ["bb-ui/ui", "bb-ui/example", "bb-ui/docs"];

export function CollapsiblePage() {
  return (
    <DemoSection
      title="Collapsible"
      description="A trigger that shows or hides a panel; the panel exposes its height for animation."
      className="flex-col items-stretch"
    >
      <Collapsible className="flex w-full max-w-sm flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-medium">3 repositories</span>
          <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
            <ChevronsUpDownIcon />
            <span className="sr-only">Toggle the list</span>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md bg-muted px-3 py-2 text-sm">bb-ui/ui</div>
        <CollapsibleContent className="flex flex-col gap-2">
          {repositories.slice(1).map((name) => (
            <div key={name} className="rounded-md bg-muted px-3 py-2 text-sm">
              {name}
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </DemoSection>
  );
}
