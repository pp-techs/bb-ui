import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";

import { DemoSection } from "../../components/demo-section";

function fakeSave() {
  return new Promise<{ name: string }>((resolve, reject) => {
    setTimeout(() => (Math.random() > 0.3 ? resolve({ name: "Project" }) : reject()), 1500);
  });
}

export function SonnerPage() {
  return (
    <DemoSection
      title="Sonner"
      description="Toasts from the `Toaster` mounted at the app root; call `toast()` from anywhere."
    >
      <Button
        variant="secondary"
        onClick={() => toast("Event created", { description: "Friday at 9:00" })}
      >
        Default
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.success("Saved", { description: "Your changes are live." })}
      >
        Success
      </Button>
      <Button variant="secondary" onClick={() => toast.info("A new version is available")}>
        Info
      </Button>
      <Button variant="secondary" onClick={() => toast.warning("Storage is almost full")}>
        Warning
      </Button>
      <Button variant="secondary" onClick={() => toast.error("Could not reach the server")}>
        Error
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast("File deleted", {
            action: { label: "Undo", onClick: () => toast.success("Restored") },
          })
        }
      >
        With an action
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.promise(fakeSave(), {
            loading: "Saving...",
            success: "Saved",
            error: "Saving failed",
          })
        }
      >
        Promise
      </Button>
    </DemoSection>
  );
}
