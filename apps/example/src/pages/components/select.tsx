import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@pp-techs/bb-ui/components/select";

import { DemoSection } from "../../components/demo-section";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "grape", label: "Grape" },
];

const timezones = [
  { value: "pst", label: "Pacific Time" },
  { value: "est", label: "Eastern Time" },
  { value: "cet", label: "Central European Time" },
  { value: "ict", label: "Indochina Time" },
];

export function SelectPage() {
  const [fruit, setFruit] = useState<string | null>("apple");
  return (
    <>
      <DemoSection
        title="Select"
        description="A dropdown for choosing one value; pass `items` so the trigger shows the label."
      >
        <Select items={fruits} value={fruit} onValueChange={setFruit}>
          <SelectTrigger className="w-44" aria-label="Fruit">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              {fruits.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select items={fruits} value={fruit} onValueChange={setFruit}>
          <SelectTrigger variant="ghost" aria-label="Fruit, no fill">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {fruits.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select items={fruits}>
          <SelectTrigger className="w-44" size="sm" aria-label="Small select">
            <SelectValue placeholder="Small trigger" />
          </SelectTrigger>
          <SelectContent>
            {fruits.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select items={fruits} disabled>
          <SelectTrigger className="w-44" aria-label="Disabled select">
            <SelectValue placeholder="Disabled" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
          </SelectContent>
        </Select>
      </DemoSection>
      <DemoSection
        title="Select with groups"
        description="Groups, labels and separators organise a long list."
      >
        <Select items={timezones} defaultValue="ict">
          <SelectTrigger className="w-56" aria-label="Time zone">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Americas</SelectLabel>
              <SelectItem value="pst">Pacific Time</SelectItem>
              <SelectItem value="est">Eastern Time</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Europe and Asia</SelectLabel>
              <SelectItem value="cet">Central European Time</SelectItem>
              <SelectItem value="ict">Indochina Time</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </DemoSection>
    </>
  );
}
