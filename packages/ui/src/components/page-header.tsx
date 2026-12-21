import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import { ChevronLeftIcon } from "lucide-react";

type PageHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** The page's name, rendered as its `h1`. */
  title: React.ReactNode;
  /** One line on what the page is for. */
  description?: React.ReactNode;
  /** Buttons for the page; one `default` button at most. */
  actions?: React.ReactNode;
  /** A `PageHeaderBack` link to the page one level up, shown above the title. */
  back?: React.ReactNode;
  /** Status badges or short facts beside the title. */
  meta?: React.ReactNode;
  /** An avatar or icon in front of the title. */
  leading?: React.ReactNode;
};

/**
 * The top of a page: title, description and the page's actions. Compact on purpose (the title is
 * `text-base`): the top bar and the sidebar already say where you are, so the page header does not
 * need to shout.
 */
function PageHeader({
  title,
  description,
  actions,
  back,
  meta,
  leading,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <div data-slot="page-header" className={cn("flex flex-col gap-2", className)} {...props}>
      {back}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          {leading}
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h1 data-slot="page-header-title" className="font-heading text-base font-medium">
                {title}
              </h1>
              {meta}
            </div>
            {description && (
              <p data-slot="page-header-description" className="text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>
        {actions && (
          <div
            data-slot="page-header-actions"
            className="flex shrink-0 flex-wrap items-center gap-2"
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

/** The link to the page one level up. `render` takes the router's link: `render={<Link to="/" />}`. */
function PageHeaderBack({ className, children, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "inline-flex w-fit items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:size-4",
          className,
        ),
        children: (
          <>
            <ChevronLeftIcon aria-hidden />
            {children}
          </>
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "page-header-back",
    },
  });
}

export { PageHeader, PageHeaderBack };
