import { Button } from "@pp-techs/bb-ui/components/button";
import { Field, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pp-techs/bb-ui/components/sheet";

import { DemoSection } from "../../components/demo-section";

const sides = ["top", "right", "bottom", "left"] as const;

export function SheetPage() {
  return (
    <DemoSection title="Sheet" description="A panel that slides in from any edge of the screen.">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="secondary" className="capitalize" />}>
            {side}
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>This sheet opens from the {side} edge.</SheetDescription>
            </SheetHeader>
            <div className="px-6">
              <Field>
                <FieldLabel htmlFor={`sheet-name-${side}`}>Name</FieldLabel>
                <Input id={`sheet-name-${side}`} defaultValue="Ada Lovelace" />
              </Field>
            </div>
            <SheetFooter>
              <Button>Save changes</Button>
              <SheetClose render={<Button variant="secondary" />}>Cancel</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </DemoSection>
  );
}
