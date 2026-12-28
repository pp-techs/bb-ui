import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@pp-techs/bb-ui/components/dialog";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";

import { DemoSection } from "../../components/demo-section";

export function DialogPage() {
  return (
    <DemoSection
      title="Dialog"
      description="A modal window with a header, a body and a footer; the corner close button is built in."
    >
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Change how your name shows to other people.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
            <Input id="dialog-name" defaultValue="Ada Lovelace" />
          </Field>
          <DialogFooter showCloseButton>
            <Button>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>
          Without a close button
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Read this first</DialogTitle>
            <DialogDescription>
              This dialog has no corner button, so it closes only from the footer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter showCloseButton closeLabel="Got it" />
        </DialogContent>
      </Dialog>
    </DemoSection>
  );
}
