import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";
import { DashboardSquare01Icon, ListIcon } from "@pp-techs/bb-ui/icons";
import { ToggleGroup, ToggleGroupItem } from "@pp-techs/bb-ui/components/toggle-group";

import { DemoSection } from "../../components/demo-section";

export function ToggleGroupPage() {
  return (
    <>
      <DemoSection
        title="Toggle group"
        description="Picks one of a few views. The picked item is a raised surface inside one filled track."
      >
        <ToggleGroup defaultValue={["list"]}>
          <ToggleGroupItem value="list">
            <ListIcon /> List
          </ToggleGroupItem>
          <ToggleGroupItem value="grid">
            <DashboardSquare01Icon /> Grid
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup size="sm" defaultValue={["day"]}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>
      <DemoSection
        title="Outline toggle group"
        description="Several toggles that act together: `multiple` allows more than one pressed at a time."
      >
        <ToggleGroup multiple variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>
      <DemoSection
        title="Joined toggle group"
        description="With `spacing={0}` the items join into one control; without `multiple` only one is pressed."
      >
        <ToggleGroup variant="outline" spacing={0} defaultValue={["left"]}>
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup variant="outline" spacing={0} orientation="vertical" defaultValue={["a"]}>
          <ToggleGroupItem value="a">Day</ToggleGroupItem>
          <ToggleGroupItem value="b">Week</ToggleGroupItem>
          <ToggleGroupItem value="c">Month</ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>
    </>
  );
}
