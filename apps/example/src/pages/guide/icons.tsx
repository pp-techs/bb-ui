import { useState } from "react";
import * as icons from "@pp-techs/bb-ui/icons";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@pp-techs/bb-ui/components/empty";

import { DemoSection } from "../../components/demo-section";
import { GroupFilter } from "../../components/group-filter";
import { iconGroups } from "../../data/icon-groups";

/** `arrow-down` is exported as `ArrowDownIcon`. */
const exportName = (name: string) =>
  `${name.replace(/(^|-)(\w)/g, (_, _dash, char: string) => char.toUpperCase())}Icon`;

const grouped = iconGroups.map(({ title, names }) => ({
  title,
  names: names.split(" ").map(exportName),
}));
const known = new Set(grouped.flatMap((group) => group.names));
const other = Object.keys(icons).filter((name) => !known.has(name));
const groups = other.length ? [...grouped, { title: "Other", names: other }] : grouped;
const count = Object.keys(icons).length;
/** "Other" has thousands of icons: a group shows this many, and the search finds the rest. */
const MAX_SHOWN = 300;

export function IconsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const words = query
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
  const found = groups
    .filter(({ title }) => !group || title === group)
    .map(({ title, names }) => ({
      title,
      names: names.filter((name) => words.every((word) => name.toLowerCase().includes(word))),
    }))
    .filter(({ names }) => names.length > 0);
  return (
    <>
      <DemoSection
        title="PP icons"
        description={`${count} icons in one colour: the whole free set of Hugeicons, and two of our own. Import them by name from @pp-techs/bb-ui/icons.`}
        className="flex-col items-stretch gap-6"
      >
        <GroupFilter
          label="Search icons"
          query={query}
          onQueryChange={setQuery}
          groups={groups.map(({ title }) => title)}
          group={group}
          onGroupChange={setGroup}
        />
        {found.map(({ title, names }) => (
          <section key={title} className="flex flex-col gap-2">
            <h3 className="text-sm font-medium">
              {title} <span className="font-normal text-muted-foreground">{names.length}</span>
            </h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(28),1fr))] gap-2">
              {names.slice(0, MAX_SHOWN).map((name) => {
                const Icon = icons[name as keyof typeof icons];
                return (
                  <li
                    key={name}
                    className="flex min-w-0 flex-col items-center gap-2 rounded-lg bg-muted/50 px-2 py-4"
                  >
                    <Icon className="size-6" />
                    {/* A long name breaks between its words, so it can be read in full. */}
                    <span className="max-w-full text-center text-xs text-muted-foreground">
                      {name.split(/(?=[A-Z])/).map((word, index) => (
                        <span key={index}>
                          {word}
                          <wbr />
                        </span>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
            {names.length > MAX_SHOWN && (
              <p className="text-sm text-muted-foreground">
                Showing {MAX_SHOWN} of {names.length}. Search to find the others.
              </p>
            )}
          </section>
        ))}
        {found.length === 0 && (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No icon found</EmptyTitle>
              <EmptyDescription>Try another word, or look in all groups.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </DemoSection>
      <DemoSection
        title="Icons take the text colour"
        description="Colour an icon with a text class, or let it follow the button, badge or alert it sits in."
      >
        <icons.UserAdd01Icon className="size-6" />
        <icons.UserAdd01Icon className="size-6 text-muted-foreground" />
        <icons.CheckmarkCircle02Icon className="size-6 text-success" />
        <icons.TriangleAlertIcon className="size-6 text-warning" />
        <icons.TrashIcon className="size-6 text-destructive" />
      </DemoSection>
    </>
  );
}
