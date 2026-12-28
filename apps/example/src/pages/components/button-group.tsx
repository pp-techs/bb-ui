import { ChevronDownIcon, MinusIcon, PlusIcon } from "@pp-techs/bb-ui/icons";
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
        description="Joins related buttons into one control with a thin gap between them (`ButtonGroupSeparator`)."
      >
        <ButtonGroup>
          <Button variant="secondary">Archive</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary">Report</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary">Snooze</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="secondary">Save</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="More options">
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
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="Decrease">
            <MinusIcon />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="Increase">
            <PlusIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="secondary">Top</Button>
          <ButtonGroupSeparator orientation="horizontal" />
          <Button variant="secondary">Middle</Button>
          <ButtonGroupSeparator orientation="horizontal" />
          <Button variant="secondary">Bottom</Button>
        </ButtonGroup>
      </DemoSection>
    </>
  );
}
