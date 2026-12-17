import { useState, type FormEvent } from "react";
import { createModal, ModalCancelledError } from "@buiducnhat/better-modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@pp-techs/bb-ui/components/alert-dialog";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@pp-techs/bb-ui/components/sheet";

type ConfirmProps = { title: string; description: string; action: string };

/** `await confirm.show(...)` gives `true` for the action and `false` for cancel, ESC or backdrop. */
export const confirm = createModal<ConfirmProps, boolean>(
  "confirm",
  ({ modal, title, description, action }) => (
    <AlertDialog
      open={modal.visible}
      // Fires only when the person dismisses it (ESC, backdrop, cancel), not when we resolve.
      onOpenChange={(open) => {
        if (!open) modal.resolve(false);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => modal.resolve(true)}>
            {action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
);

type RenameProps = { name: string };

/** Resolves with the new name. Dismissing it rejects with `ModalCancelledError`. */
export const rename = createModal<RenameProps, string>("rename", ({ modal, name }) => (
  <Sheet open={modal.visible} onOpenChange={(open) => !open && modal.hide()}>
    <SheetContent>
      {/* The sheet's content unmounts when it closes, so the draft starts from `name` each time. */}
      <RenameForm name={name} onSave={modal.resolve} />
    </SheetContent>
  </Sheet>
));

function RenameForm({ name, onSave }: { name: string; onSave: (value: string) => void }) {
  const [value, setValue] = useState(name);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (value.trim()) onSave(value.trim());
  }

  return (
    <form onSubmit={submit} className="flex h-full flex-col gap-4">
      <SheetHeader>
        <SheetTitle>Rename project</SheetTitle>
        <SheetDescription>Everyone with access sees the new name.</SheetDescription>
      </SheetHeader>
      <div className="px-4">
        <Field>
          <FieldLabel htmlFor="rename-name">Name</FieldLabel>
          <Input id="rename-name" value={value} onChange={(e) => setValue(e.target.value)} />
        </Field>
      </div>
      <SheetFooter>
        <Button type="submit">Save name</Button>
      </SheetFooter>
    </form>
  );
}

export { ModalCancelledError };
