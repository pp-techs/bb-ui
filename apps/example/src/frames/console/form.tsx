import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@pp-techs/bb-ui/components/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import { PageHeader, PageHeaderBack } from "@pp-techs/bb-ui/components/page-header";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@pp-techs/bb-ui/components/select";
import { Textarea } from "@pp-techs/bb-ui/components/textarea";

import { departments } from "../../data/people";

/** A form too long for a dialog: one column of cards, the buttons under the last one. */
export function FormPage() {
  const [error, setError] = useState<string>();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = !new FormData(event.currentTarget).get("what");
    setError(missing ? "Say what you want to buy." : undefined);
    if (!missing) toast.success("Request sent");
  }
  return (
    <form noValidate onSubmit={submit} className="flex w-full max-w-3xl flex-col gap-6">
      <PageHeader
        back={<PageHeaderBack href="#/frame-console/overview">Overview</PageHeaderBack>}
        title="New expense request"
        description="Your manager answers it before you spend anything."
      />
      <Card>
        <CardHeader>
          <CardTitle>What you need</CardTitle>
          <CardDescription>One request may hold several things</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={error ? true : undefined}>
              <FieldLabel htmlFor="console-what">What to buy</FieldLabel>
              <Input id="console-what" name="what" aria-invalid={error ? true : undefined} />
              <FieldError>{error}</FieldError>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="console-amount">Amount</FieldLabel>
                <Input id="console-amount" inputMode="numeric" placeholder="1,500,000" />
              </Field>
              <Field>
                <FieldLabel htmlFor="console-department">Department</FieldLabel>
                <Select defaultValue={departments[0]}>
                  <SelectTrigger id="console-department" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((name) => (
                      <SelectItem key={name} value={name}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="console-why">Why</FieldLabel>
              <Textarea id="console-why" rows={3} />
              <FieldDescription>Shown to whoever approves it.</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary">
          Save as draft
        </Button>
        <Button type="submit">Send request</Button>
      </div>
    </form>
  );
}
