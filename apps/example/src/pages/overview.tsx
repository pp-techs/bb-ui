import { ArrowRightIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@pp-techs/bb-ui/components/item";
import { Switch } from "@pp-techs/bb-ui/components/switch";

import { DemoSection } from "../components/demo-section";
import { densityOptions } from "../lib/use-density";
import { blockPages, componentPages } from "../nav";

export function OverviewPage() {
  return (
    <>
      <DemoSection
        title="Density"
        description="The same controls at each preset, side by side. Each column sets data-density on itself; the rows button in the header sets it for the whole site."
        className="items-stretch"
      >
        <div className="grid w-full items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {densityOptions.map((option) => (
            <div
              key={option.value}
              data-density={option.value}
              className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{option.label}</span>
                <Badge variant="secondary">{option.value}</Badge>
              </div>
              <Input
                placeholder="Search projects"
                aria-label={`Search projects, ${option.label}`}
              />
              <Field orientation="horizontal">
                <FieldLabel htmlFor={`overview-notify-${option.value}`}>Notifications</FieldLabel>
                <Switch id={`overview-notify-${option.value}`} defaultChecked />
              </Field>
              <div className="flex gap-2">
                <Button>Save</Button>
                <Button variant="secondary">Cancel</Button>
              </div>
            </div>
          ))}
        </div>
      </DemoSection>
      <DemoSection
        title="Blocks"
        description="Realistic screens built from the components, with fake data."
        className="items-stretch"
      >
        <ItemGroup className="w-full">
          {blockPages.map((page) => (
            <Item key={page.id} variant="outline" render={<a href={`#/${page.id}`} />}>
              <ItemMedia variant="icon">
                <page.icon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{page.title}</ItemTitle>
                <ItemDescription>{page.description}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ArrowRightIcon className="size-4" />
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </DemoSection>
      <DemoSection
        title={`Components (${componentPages.length})`}
        description="Every component of @pp-techs/bb-ui has a page with its main variants and states."
      >
        {componentPages.map((page) => (
          <Badge key={page.id} variant="secondary" render={<a href={`#/${page.id}`} />}>
            {page.title}
          </Badge>
        ))}
      </DemoSection>
    </>
  );
}
