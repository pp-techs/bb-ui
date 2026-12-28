import type { ReactNode } from "react";
import { Avatar, AvatarFallback } from "@pp-techs/bb-ui/components/avatar";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Card, CardContent } from "@pp-techs/bb-ui/components/card";
import type { Person } from "../../data/people";

const tones = { Active: "success", "On leave": "warning", Invited: "secondary" } as const;

export function StatusBadge({ status }: { status: Person["status"] }) {
  return <Badge variant={tones[status]}>{status}</Badge>;
}

/** Who a row is about: the avatar, the name, and one line under it. */
export function PersonCell({ name, sub }: { name: string; sub?: string }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Avatar aria-hidden>
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{name}</span>
        {sub && <span className="truncate text-xs text-muted-foreground">{sub}</span>}
      </span>
    </span>
  );
}

/** One number of the overview. The number is the only text on a page bigger than its title. */
export function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: ReactNode;
  hint: string;
  icon: ReactNode;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3 text-muted-foreground [&_svg]:size-4">
          <p className="text-sm">{label}</p>
          {icon}
        </div>
        <p className="font-heading text-2xl font-medium tabular-nums">{value}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

/** A titled block that sits on the page itself: a table, a list. A `Card` has its own title. */
export function Section({
  title,
  count,
  actions,
  children,
}: {
  title: string;
  count?: number;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-heading text-base font-medium">
          {title}
          {!!count && <Badge variant="secondary">{count}</Badge>}
        </h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

/** Label and value pairs of a record. */
export function Facts({ items }: { items: [label: string, value: ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="text-sm font-medium break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
