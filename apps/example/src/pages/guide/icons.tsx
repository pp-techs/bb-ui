import { useState } from "react";
import * as icons from "@pp-techs/bb-ui/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pp-techs/bb-ui/components/input-group";

import { DemoSection } from "../../components/demo-section";

const all = Object.entries(icons);

export function IconsPage() {
  const [query, setQuery] = useState("");
  const found = all.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <DemoSection
        title="PP icons"
        description={`${all.length} icons drawn for PP products. Each has one detail in the accent colour. Import them by name from @pp-techs/bb-ui/icons.`}
        className="flex-col items-stretch"
      >
        <InputGroup className="max-w-xs">
          <InputGroupAddon>
            <icons.SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search icons"
            placeholder="Search icons"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
        <ul className="grid content-start items-start grid-cols-[repeat(auto-fill,minmax(--spacing(28),1fr))] gap-2">
          {found.map(([name, Icon]) => (
            <li
              key={name}
              className="flex min-w-0 flex-col items-center gap-2 rounded-lg bg-muted/50 px-2 py-4"
            >
              <Icon className="size-6" />
              <span className="max-w-full truncate text-xs text-muted-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </DemoSection>
      <DemoSection
        title="One colour on coloured surfaces"
        description="In coloured text, and on filled buttons, badges and alerts, the accent follows the icon."
      >
        <icons.UserPlusIcon className="size-6" />
        <icons.UserPlusIcon className="size-6 text-muted-foreground" />
        <icons.CheckCircleIcon className="size-6 text-success" />
        <icons.AlertTriangleIcon className="size-6 text-warning" />
        <icons.TrashIcon className="size-6 text-destructive" />
      </DemoSection>
    </>
  );
}
