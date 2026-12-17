import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@pp-techs/bb-ui/components/native-select";

import { DemoSection } from "../../components/demo-section";

export function NativeSelectPage() {
  return (
    <>
      <DemoSection
        title="Native select"
        description="A styled wrapper around the browser select, with option groups."
      >
        <NativeSelect aria-label="Fruit" defaultValue="">
          <NativeSelectOption value="" disabled>
            Select a fruit
          </NativeSelectOption>
          <NativeSelectOption value="apple">Apple</NativeSelectOption>
          <NativeSelectOption value="banana">Banana</NativeSelectOption>
          <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
        </NativeSelect>
        <NativeSelect aria-label="Department" defaultValue="eng">
          <NativeSelectOptGroup label="Product">
            <NativeSelectOption value="eng">Engineering</NativeSelectOption>
            <NativeSelectOption value="design">Design</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Company">
            <NativeSelectOption value="sales">Sales</NativeSelectOption>
            <NativeSelectOption value="people">People</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </DemoSection>
      <DemoSection
        title="Sizes and states"
        description='`size="sm"` is a shorter field; `disabled` and `aria-invalid` are styled.'
      >
        <NativeSelect aria-label="Small" size="sm" defaultValue="a">
          <NativeSelectOption value="a">Small</NativeSelectOption>
          <NativeSelectOption value="b">Another option</NativeSelectOption>
        </NativeSelect>
        <NativeSelect aria-label="Disabled" disabled defaultValue="a">
          <NativeSelectOption value="a">Disabled</NativeSelectOption>
        </NativeSelect>
        <NativeSelect aria-label="Invalid" aria-invalid defaultValue="a">
          <NativeSelectOption value="a">Invalid</NativeSelectOption>
          <NativeSelectOption value="b">Another option</NativeSelectOption>
        </NativeSelect>
      </DemoSection>
    </>
  );
}
