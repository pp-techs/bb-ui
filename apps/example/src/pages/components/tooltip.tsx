import { PlusIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Kbd } from "@pp-techs/bb-ui/components/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@pp-techs/bb-ui/components/tooltip";

import { DemoSection } from "../../components/demo-section";

const sides = ["top", "right", "bottom", "left"] as const;

export function TooltipPage() {
  return (
    <DemoSection
      title="Tooltip"
      description="A short hint on hover or focus; the app is wrapped in one `TooltipProvider`."
    >
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="Add" />}>
          <PlusIcon />
        </TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" />}>With a shortcut</TooltipTrigger>
        <TooltipContent>
          Save <Kbd>Ctrl S</Kbd>
        </TooltipContent>
      </Tooltip>
      {sides.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="ghost" className="capitalize" />}>
            {side}
          </TooltipTrigger>
          <TooltipContent side={side}>Opens on the {side}</TooltipContent>
        </Tooltip>
      ))}
    </DemoSection>
  );
}
