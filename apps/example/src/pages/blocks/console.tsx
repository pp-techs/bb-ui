import { ExternalLinkIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";

import { DemoSection } from "../../components/demo-section";
import { C, GuideTable } from "../../components/guide";

const frame = "#/frame-console/overview";

const text = [
  ["A key number", "text-2xl font-medium tabular-nums", "24px"],
  ["Title of the page, a card, a dialog, a section", "text-base font-medium", "16px"],
  ["Heading inside a card, label, table head, name of a row", "text-sm font-medium", "14px"],
  ["Everything people read", "text-sm", "14px"],
  ["Second line of a row, hint under a number, range of a list", "text-xs", "12px"],
];

const sizes = [
  ["Page header, form, dialog, toolbar of a list", "default", "32px"],
  ["Card header, section, row of a table", "sm, icon-sm", "28px"],
  ["The one button of a sign-in page", "lg", "40px"],
];

const pages = [
  ["List", "Toolbar, table and range on the page itself, no card", "default, wide"],
  ["Record", "Way back, status beside the name, tabs, then cards", "default"],
  ["Form", "One column of cards, buttons at the end", "max-w-3xl"],
  ["Settings", "One card per subject, its title inside it", "max-w-3xl"],
  ["Overview", "Up to four numbers, what waits, then the rest", "default"],
];

export function ConsolePage() {
  return (
    <>
      <DemoSection
        title="Console app"
        description="An HR app with the five kinds of page every console app has. Use the menu, search the list, open a person."
        className="flex-col items-stretch"
      >
        <iframe title="Console app" src={frame} className="h-[44rem] w-full rounded-lg border" />
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          nativeButton={false}
          render={<a href={frame} target="_blank" rel="noreferrer" />}
        >
          <ExternalLinkIcon data-icon="inline-start" />
          Open it in a full window
        </Button>
      </DemoSection>
      <DemoSection
        title="Kinds of page"
        description="What each is made of, and how wide it gets."
        className="block"
      >
        <GuideTable head={["Page", "Made of", "Width"]} rows={pages} />
      </DemoSection>
      <DemoSection
        title="Text"
        description="Five steps and two weights cover a whole app. Anything else is a mistake or belongs in the kit."
        className="block"
      >
        <GuideTable
          head={["For", "Classes", "Size"]}
          rows={text.map(([what, classes, size]) => [what, <C key="c">{classes}</C>, size])}
        />
      </DemoSection>
      <DemoSection
        title="Buttons"
        description="The size says where the button is, not how important it is: the variant does that."
        className="block"
      >
        <GuideTable
          head={["Where", "Size", "Height"]}
          rows={sizes.map(([where, size, height]) => [where, <C key="c">{size}</C>, height])}
        />
      </DemoSection>
    </>
  );
}
