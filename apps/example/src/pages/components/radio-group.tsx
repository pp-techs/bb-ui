import { useState } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@pp-techs/bb-ui/components/field";
import { RadioCard, RadioGroup, RadioGroupItem } from "@pp-techs/bb-ui/components/radio-group";
import { cn } from "@pp-techs/bb-ui/lib/utils";

import { DemoSection } from "../../components/demo-section";

const plans = [
  { value: "starter", name: "Starter", price: "$0" },
  { value: "team", name: "Team", price: "$12" },
  { value: "business", name: "Business", price: "$40" },
];

export function RadioGroupPage() {
  const [plan, setPlan] = useState("team");
  return (
    <>
      <DemoSection
        title="Radio group"
        description="Pick one option out of several; arrow keys move between them."
        className="flex-col items-start"
      >
        <RadioGroup defaultValue="comfortable" className="w-fit">
          <Field orientation="horizontal">
            <RadioGroupItem value="default" id="r-default" />
            <FieldLabel htmlFor="r-default">Default</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="comfortable" id="r-comfortable" />
            <FieldContent>
              <FieldLabel htmlFor="r-comfortable">Comfortable</FieldLabel>
              <FieldDescription>More room between rows.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-disabled>
            <RadioGroupItem value="compact" id="r-compact" disabled />
            <FieldLabel htmlFor="r-compact">Compact (disabled)</FieldLabel>
          </Field>
        </RadioGroup>
      </DemoSection>
      <DemoSection
        title="Radio card"
        description="A radio drawn as its children; style the checked state with `data-checked:`."
      >
        <RadioGroup value={plan} onValueChange={setPlan} className="grid-cols-3">
          {plans.map((item) => (
            <RadioCard
              key={item.value}
              value={item.value}
              className={cn(
                "flex flex-col gap-1 rounded-lg border border-transparent bg-input p-4 text-left",
                "data-checked:border-primary data-checked:bg-primary/5",
              )}
            >
              <span className="text-sm font-medium">{item.name}</span>
              <span className="text-xs text-muted-foreground">{item.price} per month</span>
            </RadioCard>
          ))}
        </RadioGroup>
      </DemoSection>
    </>
  );
}
