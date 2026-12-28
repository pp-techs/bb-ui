import { cn } from "cn";
import { LoaderIcon } from "../icons";

import { useUiLabels } from "./ui-labels";

function Spinner({
  className,
  label,
  ...props
}: React.ComponentProps<"svg"> & {
  /** Accessible name announced for the status icon. */
  label?: string;
}) {
  const labels = useUiLabels();
  return (
    <LoaderIcon
      data-slot="spinner"
      role="status"
      aria-label={label ?? labels.loading}
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
