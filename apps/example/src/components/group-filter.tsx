import { Search01Icon, XIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@pp-techs/bb-ui/components/input-group";

/** Search and one button per group, above a grid. `group` is "" for all of them. */
export function GroupFilter({
  label,
  query,
  onQueryChange,
  groups,
  group,
  onGroupChange,
}: {
  /** Name of the search field, also its placeholder. */
  label: string;
  query: string;
  onQueryChange: (query: string) => void;
  groups: string[];
  group: string;
  onGroupChange: (group: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <InputGroup className="max-w-xs">
        <InputGroupAddon>
          <Search01Icon />
        </InputGroupAddon>
        <InputGroupInput
          aria-label={label}
          placeholder={label}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {query && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear search"
              onClick={() => onQueryChange("")}
            >
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <div role="group" aria-label="Groups" className="-mx-2.5 flex flex-wrap gap-1">
        {["", ...groups].map((title) => (
          <Button
            key={title}
            variant={title === group ? "secondary" : "ghost"}
            aria-pressed={title === group}
            className={title === group ? undefined : "text-muted-foreground"}
            onClick={() => onGroupChange(title)}
          >
            {title || "All"}
          </Button>
        ))}
      </div>
    </div>
  );
}
