import { useState } from "react";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@pp-techs/bb-ui/components/empty";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import { Switch } from "@pp-techs/bb-ui/components/switch";

import { componentPreviews } from "../components/component-previews";
import { DemoSection } from "../components/demo-section";
import { GroupFilter } from "../components/group-filter";
import { densityOptions } from "../lib/use-density";
import { blockPages, componentGroups, componentPages, type ComponentPage } from "../nav";

function ComponentCard({ page }: { page: ComponentPage }) {
  return (
    <li className="relative flex min-w-0 flex-col overflow-hidden rounded-lg border transition-colors focus-within:border-ring hover:bg-accent">
      {/* A picture of the component: the link below covers the card, so nothing in it can be used. */}
      <div
        inert
        className="flex h-32 items-center justify-center gap-2 overflow-hidden bg-muted/50 px-4 max-sm:[zoom:0.8]"
      >
        {componentPreviews[page.id]}
      </div>
      <div className="flex flex-col gap-0.5 border-t px-3 py-2.5">
        <a
          href={`#/${page.id}`}
          className="text-sm font-medium outline-none after:absolute after:inset-0"
        >
          {page.title}
        </a>
        <span className="text-xs text-muted-foreground">{page.description}</span>
      </div>
    </li>
  );
}

function Components() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const words = query
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
  const found = componentGroups
    .filter(({ title }) => !group || title === group)
    .map(({ title, pages }) => ({
      title,
      pages: pages.filter((page) => {
        const text = `${page.title} ${page.id} ${page.description}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter(({ pages }) => pages.length > 0);
  return (
    <DemoSection
      title={`Components (${componentPages.length})`}
      description="Find one by its name or by what it is for. Each page shows the main variants and states."
      className="flex-col items-stretch gap-6"
    >
      <GroupFilter
        label="Search components"
        query={query}
        onQueryChange={setQuery}
        groups={componentGroups.map(({ title }) => title)}
        group={group}
        onGroupChange={setGroup}
      />
      {found.map(({ title, pages }) => (
        <section key={title} className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">
            {title} <span className="font-normal text-muted-foreground">{pages.length}</span>
          </h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(--spacing(56),1fr))]">
            {pages.map((page) => (
              <ComponentCard key={page.id} page={page} />
            ))}
          </ul>
        </section>
      ))}
      {found.length === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No component found</EmptyTitle>
            <EmptyDescription>Try another word, or look in all groups.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </DemoSection>
  );
}

export function OverviewPage() {
  return (
    <>
      <Components />
      <DemoSection
        title={`Blocks (${blockPages.length})`}
        description="Realistic screens built from the components, with fake data."
        className="flex-col items-stretch"
      >
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(72),1fr))] gap-3">
          {blockPages.map((page) => (
            <li
              key={page.id}
              className="relative flex min-w-0 gap-3 rounded-lg border p-3 transition-colors focus-within:border-ring hover:bg-accent"
            >
              <page.icon className="size-5 shrink-0" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <a
                  href={`#/${page.id}`}
                  className="text-sm font-medium outline-none after:absolute after:inset-0"
                >
                  {page.title}
                </a>
                <span className="text-xs text-muted-foreground">{page.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </DemoSection>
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
              className="flex min-w-0 flex-col gap-3 rounded-lg border p-4"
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
    </>
  );
}
