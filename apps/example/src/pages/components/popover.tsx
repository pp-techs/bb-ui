import { Button } from "@pp-techs/bb-ui/components/button";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@pp-techs/bb-ui/components/popover";

import { DemoSection } from "../../components/demo-section";

export function PopoverPage() {
  return (
    <DemoSection
      title="Popover"
      description="A floating panel anchored to its trigger; it can hold a small form."
    >
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>Dimensions</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the size of the layer.</PopoverDescription>
          </PopoverHeader>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="pop-width" className="w-16">
              Width
            </FieldLabel>
            <Input id="pop-width" defaultValue="100%" />
          </Field>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="pop-height" className="w-16">
              Height
            </FieldLabel>
            <Input id="pop-height" defaultValue="25px" />
          </Field>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>Open on the right</PopoverTrigger>
        <PopoverContent side="right" align="start">
          <PopoverHeader>
            <PopoverTitle>Placement</PopoverTitle>
            <PopoverDescription>
              `side` and `align` choose where the panel opens.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </DemoSection>
  );
}
