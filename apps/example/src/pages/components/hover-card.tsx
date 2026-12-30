import { Calendar04Icon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@pp-techs/bb-ui/components/hover-card";

import { DemoSection } from "../../components/demo-section";

export function HoverCardPage() {
  return (
    <DemoSection
      title="Hover card"
      description="A preview that opens when the pointer rests on a link or a button."
    >
      <HoverCard>
        <HoverCardTrigger render={<Button variant="link" />}>@bb-ui</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex flex-col gap-2">
            <h4 className="text-sm font-semibold">@bb-ui</h4>
            <p className="text-sm">The UI kit behind this page: shadcn components on Base UI.</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar04Icon className="size-3.5" />
              Joined December 2025
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </DemoSection>
  );
}
