import { ChevronDownIcon, MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@pp-techs/bb-ui/components/button-group";

import { DemoSection } from "../../components/demo-section";

export function ButtonGroupPage() {
  return (
    <>
      <DemoSection
        title="Button group"
        description="Joins related buttons into one control with shared borders."
      >
        <ButtonGroup>
          <Button variant="outline">Archive</Button>
          <Button variant="outline">Report</Button>
          <Button variant="outline">Snooze</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">Save</Button>
          <ButtonGroupSeparator />
          <Button variant="outline" size="icon" aria-label="More options">
            <ChevronDownIcon />
          </Button>
        </ButtonGroup>
      </DemoSection>
      <DemoSection
        title="Text and vertical"
        description="`ButtonGroupText` adds a label; `orientation` stacks the buttons."
      >
        <ButtonGroup>
          <ButtonGroupText>Quantity</ButtonGroupText>
          <Button variant="outline" size="icon" aria-label="Decrease">
            <MinusIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Increase">
            <PlusIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="outline">Top</Button>
          <Button variant="outline">Middle</Button>
          <Button variant="outline">Bottom</Button>
        </ButtonGroup>
      </DemoSection>
    </>
  );
}
