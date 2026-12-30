import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CheckmarkCircle02Icon,
  InfoIcon,
  TriangleAlertIcon,
  CancelCircleIcon,
  LoaderIcon,
} from "../icons";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      // Sonner's own offsets (24px, 16px on a narrow screen) are under a phone's notch.
      offset={{ top: "calc(env(safe-area-inset-top) + 24px)" }}
      mobileOffset={{ top: "calc(env(safe-area-inset-top) + 16px)" }}
      icons={{
        success: <CheckmarkCircle02Icon className="size-4 text-success" />,
        info: <InfoIcon className="size-4 text-info" />,
        warning: <TriangleAlertIcon className="size-4 text-warning" />,
        error: <CancelCircleIcon className="size-4 text-destructive" />,
        loading: <LoaderIcon className="size-4 animate-spin text-muted-foreground" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "transparent",
          "--border-radius": "calc(var(--radius) + min(var(--radius) * 4, var(--spacing)))",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast shadow-md!",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
