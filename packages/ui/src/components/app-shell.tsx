import * as React from "react";
import { cn } from "cn";

import { Separator } from "./separator";
import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from "./sidebar";

/**
 * The frame of a PP console app: an inset sidebar, a compact top bar and one scrolling content
 * area. The sidebar colour frames the window and the page sits on a raised panel beside it, as in
 * PP Agent. Only the content area scrolls, so the sidebar and the top bar stay put.
 *
 * ```tsx
 * <AppShell>
 *   <AppShellSidebar>
 *     <SidebarHeader>…</SidebarHeader>
 *     <SidebarContent>…</SidebarContent>
 *     <SidebarFooter>…</SidebarFooter>
 *   </AppShellSidebar>
 *   <AppShellMain>
 *     <AppShellHeader>
 *       <Breadcrumb>…</Breadcrumb>
 *     </AppShellHeader>
 *     <AppShellContent>{page}</AppShellContent>
 *   </AppShellMain>
 * </AppShell>
 * ```
 */
function AppShell({ className, ...props }: React.ComponentProps<typeof SidebarProvider>) {
  return (
    <SidebarProvider
      data-slot="app-shell"
      className={cn("h-svh overflow-hidden", className)}
      {...props}
    />
  );
}

/** The app's sidebar: inset, and folding to icons on desktop. Compose the sidebar parts inside. */
function AppShellSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return <Sidebar data-slot="app-shell-sidebar" variant="inset" collapsible="icon" {...props} />;
}

/** The raised panel beside the sidebar that holds the top bar and the content. */
function AppShellMain({ className, ...props }: React.ComponentProps<typeof SidebarInset>) {
  return (
    <SidebarInset
      data-slot="app-shell-main"
      className={cn("min-h-0 min-w-0 overflow-hidden", className)}
      {...props}
    />
  );
}

/**
 * The top bar: the sidebar toggle, then its children (usually a breadcrumb). Put actions in
 * `AppShellHeaderActions` to push them to the end. A page without an `AppShellSidebar` has nothing to
 * toggle: pass `toggle={false}`.
 */
function AppShellHeader({
  className,
  children,
  toggle = true,
  ...props
}: React.ComponentProps<"header"> & { toggle?: boolean }) {
  return (
    <header
      data-slot="app-shell-header"
      className={cn("flex h-12 shrink-0 items-center gap-2 px-4", className)}
      {...props}
    >
      {toggle && (
        <>
          <SidebarTrigger />
          <Separator
            orientation="vertical"
            className="data-vertical:h-4 data-vertical:self-center"
          />
        </>
      )}
      {children}
    </header>
  );
}

/** Buttons and menus at the end of the top bar. */
function AppShellHeaderActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-shell-header-actions"
      className={cn("ml-auto flex shrink-0 items-center gap-1", className)}
      {...props}
    />
  );
}

/**
 * The scrolling page area. `width` caps the page: `default` for forms and settings, `wide` for
 * tables with many columns, `full` for boards and editors that use every pixel. Give it an `id`
 * if the router restores scroll positions per element.
 */
function AppShellContent({
  className,
  width = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & { width?: "default" | "wide" | "full" }) {
  return (
    <div
      data-slot="app-shell-content"
      data-width={width}
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto"
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex w-full min-w-0 flex-col gap-6 p-4 md:p-6",
          width === "default" && "max-w-6xl",
          width === "wide" && "max-w-screen-2xl",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellHeaderActions,
  AppShellMain,
  AppShellSidebar,
};
