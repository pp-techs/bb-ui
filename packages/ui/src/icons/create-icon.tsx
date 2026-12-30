import * as React from "react";

export type IconProps = React.ComponentProps<"svg">;

/** An icon. Named, so the types of thousands of icons are one line each and quick to check. */
export interface IconComponent {
  (props: IconProps): React.JSX.Element;
  displayName: string;
}

/** The parts of an icon, in the format of `@hugeicons/core-free-icons`. */
export type IconShape = readonly (readonly [
  tag: string,
  attributes: { readonly [name: string]: string | number },
])[];

/**
 * An icon of the kit: a 24 × 24 shape in the text colour. Hidden from screen readers unless it has
 * a name or a role.
 */
export function createIcon(name: string, shape: IconShape): IconComponent {
  function Icon(props: IconProps) {
    const named = props["aria-label"] || props["aria-labelledby"] || props.role;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        data-icon-name={name}
        aria-hidden={named ? undefined : true}
        {...props}
      >
        {shape.map(([tag, { key: _key, ...attributes }], index) =>
          React.createElement(tag, { key: index, ...attributes }),
        )}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}
