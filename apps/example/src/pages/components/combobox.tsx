import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@pp-techs/bb-ui/components/combobox";
import { Fragment } from "react";

import { DemoSection } from "../../components/demo-section";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro", "Vite"];

export function ComboboxPage() {
  const anchor = useComboboxAnchor();

  return (
    <>
      <DemoSection
        title="Combobox"
        description="An input that filters a list as you type; the trigger and clear buttons are optional."
        className="items-start"
      >
        <Combobox items={frameworks}>
          <ComboboxInput placeholder="Select a framework" className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Combobox items={frameworks} defaultValue="Astro">
          <ComboboxInput placeholder="With a clear button" showClear className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Combobox items={frameworks} disabled>
          <ComboboxInput placeholder="Disabled" className="w-64" />
        </Combobox>
      </DemoSection>
      <DemoSection
        title="Multiple with chips"
        description="`multiple` keeps several values as removable chips."
        className="items-start"
      >
        <Combobox items={frameworks} multiple defaultValue={["Remix", "Vite"]}>
          <ComboboxChips ref={anchor} className="w-full max-w-sm">
            <ComboboxValue>
              {(values: string[]) => (
                <Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput placeholder={values.length ? "" : "Pick frameworks"} />
                </Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </DemoSection>
    </>
  );
}
