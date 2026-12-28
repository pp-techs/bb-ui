import { useState } from "react";
import { ModalCancelledError } from "@buiducnhat/better-modal";
import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";

import { DemoSection } from "../../components/demo-section";
import { confirm, rename } from "../../modals";

export function ModalsPage() {
  const [name, setName] = useState("Quarterly report");

  async function remove() {
    const ok = await confirm.show({
      title: `Delete "${name}"?`,
      description: "The project and its files are removed for everyone.",
      action: "Delete project",
    });
    if (ok) toast.success(`Deleted ${name}`);
  }

  async function edit() {
    try {
      const next = await rename.show({ name });
      setName(next);
      toast.success(`Renamed to ${next}`);
    } catch (error) {
      // Dismissing (ESC, backdrop, close button) rejects; that is not an error to report.
      if (!(error instanceof ModalCancelledError)) throw error;
    }
  }

  return (
    <DemoSection
      title="Modals from code"
      description="better-modal opens a dialog or sheet with `await modal.show()` and returns the answer, so a handler reads top to bottom."
    >
      <p className="text-sm text-muted-foreground">Project: {name}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={edit}>
          Rename (sheet)
        </Button>
        <Button variant="destructive" onClick={remove}>
          Delete (confirm)
        </Button>
      </div>
    </DemoSection>
  );
}
