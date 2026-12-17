import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@pp-techs/bb-ui/components/accordion";

import { DemoSection } from "../../components/demo-section";

export function AccordionPage() {
  return (
    <>
      <DemoSection
        title="Accordion"
        description="Stacked sections; only one is open at a time by default."
        className="items-start"
      >
        <Accordion defaultValue={["shipping"]} className="w-full max-w-md">
          <AccordionItem value="shipping">
            <AccordionTrigger>How long does shipping take?</AccordionTrigger>
            <AccordionContent>
              Orders leave the warehouse in two working days and arrive within a week.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>Can I return an item?</AccordionTrigger>
            <AccordionContent>
              Yes, within 30 days as long as it is unused and in its original packaging.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="support" disabled>
            <AccordionTrigger>Phone support</AccordionTrigger>
            <AccordionContent>Not available right now.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoSection>
      <DemoSection
        title="Multiple open"
        description="`multiple` lets several sections stay open together."
        className="items-start"
      >
        <Accordion multiple defaultValue={["a", "b"]} className="w-full max-w-md">
          <AccordionItem value="a">
            <AccordionTrigger>First section</AccordionTrigger>
            <AccordionContent>The first panel stays open.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Second section</AccordionTrigger>
            <AccordionContent>So does the second one.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="c">
            <AccordionTrigger>Third section</AccordionTrigger>
            <AccordionContent>Open this one too.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoSection>
    </>
  );
}
