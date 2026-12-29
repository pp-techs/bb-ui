import type { ReactNode } from "react";
import { cn } from "@pp-techs/bb-ui/lib/utils";

type DemoSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
  /** Classes of the demo area; it lays its children out in a wrapping row by default. */
  className?: string;
};

/** One live demo on the page itself, so its surfaces look as they do in an app: heading, one-line description, then the demo itself. */
export function DemoSection({ title, description, children, className }: DemoSectionProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-base font-medium">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div
        // Only a row wraps: a wrapping column gives an auto-fill grid the height of a single column.
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-3 border-t pt-6 pb-4 [&.flex-col]:flex-nowrap",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}
