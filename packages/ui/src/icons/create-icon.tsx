import type * as React from "react";

export type IconProps = React.ComponentProps<"svg">;

/**
 * A PP icon: a 24 × 24 shape in the text colour with one detail in `--icon-accent`. On coloured
 * surfaces and coloured text the accent becomes `currentColor`, so the icon stays in one colour
 * (see `globals.css`). Hidden from screen readers unless it has a name or a role.
 */
export function createIcon(name: string, shape: string, accent?: string) {
  function Icon(props: IconProps) {
    const named = props["aria-label"] || props["aria-labelledby"] || props.role;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="currentColor"
        data-icon-name={name}
        aria-hidden={named ? undefined : true}
        {...props}
      >
        <path d={shape} />
        {accent && <path d={accent} fill="var(--icon-accent, currentColor)" />}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}
