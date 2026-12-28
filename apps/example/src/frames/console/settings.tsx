import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@pp-techs/bb-ui/components/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import { PageHeader } from "@pp-techs/bb-ui/components/page-header";
import { Switch } from "@pp-techs/bb-ui/components/switch";

const notices = [
  {
    id: "leave",
    label: "Leave waiting for you",
    description: "An email when somebody asks for days off.",
  },
  {
    id: "contract",
    label: "Contracts about to end",
    description: "An email 30 days before the last day.",
  },
];

/** One card per subject, its title inside it. What is typed is saved; a switch applies at once. */
export function SettingsPage() {
  const [on, setOn] = useState<string[]>(["leave"]);
  return (
    <div className="flex w-full max-w-3xl flex-col gap-6">
      <PageHeader title="Organization" description="The company's name and what it sends." />
      <Card>
        <CardHeader>
          <CardTitle>About the company</CardTitle>
          <CardDescription>Shown on contracts and in emails</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="console-company">Name</FieldLabel>
              <Input id="console-company" defaultValue="Acme" />
            </Field>
            <Field>
              <FieldLabel htmlFor="console-tax">Tax number</FieldLabel>
              <Input id="console-tax" defaultValue="0100000001" />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button onClick={() => toast.success("Settings saved")}>Save changes</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Switches apply at once</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            {notices.map((notice) => (
              <Field key={notice.id} orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor={`console-${notice.id}`}>{notice.label}</FieldLabel>
                  <FieldDescription>{notice.description}</FieldDescription>
                </FieldContent>
                <Switch
                  id={`console-${notice.id}`}
                  checked={on.includes(notice.id)}
                  onCheckedChange={(checked) =>
                    setOn(checked ? [...on, notice.id] : on.filter((x) => x !== notice.id))
                  }
                />
              </Field>
            ))}
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}
