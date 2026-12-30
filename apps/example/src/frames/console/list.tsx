import { useState } from "react";
import {
  ArrowDown02Icon,
  ArrowUp02Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Download01Icon,
  MoreHorizontalIcon,
  PlusSignCircleIcon,
  Search01Icon,
  ArrowUpDownIcon,
  UserAdd01Icon,
  UsersIcon,
} from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@pp-techs/bb-ui/components/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@pp-techs/bb-ui/components/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pp-techs/bb-ui/components/input-group";
import { PageHeader } from "@pp-techs/bb-ui/components/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pp-techs/bb-ui/components/table";

import { departments, people } from "../../data/people";
import { PersonCell, StatusBadge } from "./parts";

const PAGE = 8;

/** Header, toolbar, table, range. They sit on the page itself: a list is not put in a card. */
export function ListPage({ onOpen }: { onOpen: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [descending, setDescending] = useState<boolean>();
  const [page, setPage] = useState(0);

  const found = people.filter(
    (p) =>
      `${p.name} ${p.email}`.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!chosen.length || chosen.includes(p.department)),
  );
  if (descending !== undefined) {
    found.sort((a, b) => a.joined.localeCompare(b.joined) * (descending ? -1 : 1));
  }
  const rows = found.slice(page * PAGE, (page + 1) * PAGE);
  const filtered = !!query || chosen.length > 0;
  const reset = () => {
    setQuery("");
    setChosen([]);
    setPage(0);
  };
  const Sorted =
    descending === undefined ? ArrowUpDownIcon : descending ? ArrowDown02Icon : ArrowUp02Icon;

  return (
    <>
      <PageHeader
        title="People"
        description="Everyone who works here, and what they do."
        actions={
          <>
            <Button variant="secondary">
              <Download01Icon data-icon="inline-start" />
              Export
            </Button>
            <Button>
              <UserAdd01Icon data-icon="inline-start" />
              Add person
            </Button>
          </>
        }
      />
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <InputGroup className="w-full sm:w-72">
            <InputGroupAddon>
              <Search01Icon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search people"
              placeholder="Search by name or email"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(0);
              }}
            />
          </InputGroup>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" className="border-dashed" />}>
              <PlusSignCircleIcon data-icon="inline-start" />
              Department
              {chosen.length > 0 && <Badge variant="secondary">{chosen.length}</Badge>}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {departments.map((name) => (
                <DropdownMenuCheckboxItem
                  key={name}
                  checked={chosen.includes(name)}
                  onCheckedChange={(on) => {
                    setChosen(on ? [...chosen, name] : chosen.filter((x) => x !== name));
                    setPage(0);
                  }}
                >
                  {name}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {filtered && (
            <Button variant="ghost" onClick={reset}>
              Clear filters
            </Button>
          )}
        </div>

        {rows.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <UsersIcon />
              </EmptyMedia>
              <EmptyTitle>Nobody matches these filters</EmptyTitle>
              <EmptyDescription>Try another name, or clear the filters.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="secondary" onClick={reset}>
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead
                  aria-sort={
                    descending === undefined ? undefined : descending ? "descending" : "ascending"
                  }
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-2.5"
                    onClick={() => setDescending((now) => (now === undefined ? true : !now))}
                  >
                    Joined
                    <Sorted data-icon="inline-end" />
                  </Button>
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-0">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((person) => (
                <TableRow
                  key={person.id}
                  className="cursor-pointer"
                  onClick={() => onOpen(person.id)}
                >
                  <TableCell>
                    <a href={`#/frame-console/people/${person.id}`}>
                      <PersonCell name={person.name} sub={person.email} />
                    </a>
                  </TableCell>
                  <TableCell>{person.title}</TableCell>
                  <TableCell>{person.department}</TableCell>
                  <TableCell className="tabular-nums">{person.joined}</TableCell>
                  <TableCell>
                    <StatusBadge status={person.status} />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`More for ${person.name}`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <MoreHorizontalIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {found.length > PAGE && (
          <div className="flex items-center justify-between gap-3 px-2">
            <p className="text-xs text-muted-foreground tabular-nums">
              {page * PAGE + 1}–{page * PAGE + rows.length} of {found.length} people
            </p>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Previous page"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Next page"
                disabled={(page + 1) * PAGE >= found.length}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
