import { useState, type FormEvent } from "react";
import { Mail01Icon } from "@pp-techs/bb-ui/icons";
import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@pp-techs/bb-ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@pp-techs/bb-ui/components/input-group";
import { RadioGroup, RadioGroupItem } from "@pp-techs/bb-ui/components/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@pp-techs/bb-ui/components/select";
import { Slider } from "@pp-techs/bb-ui/components/slider";
import { Switch } from "@pp-techs/bb-ui/components/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

import { DemoSection } from "../../components/demo-section";
import { languages, notificationOptions, timezones } from "../../data/settings";
import { densityOptions, useDensity, type Density } from "../../lib/use-density";

const initial = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  handle: "ada",
  bio: "Writes about engines, notes and numbers.",
  language: "en",
  timezone: "ict",
  fontSize: 14,
  notifications: Object.fromEntries(
    notificationOptions.map((item) => [item.id, item.defaultChecked]),
  ),
};

type Values = typeof initial;

export function SettingsPage() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  // Density is the real preset of this site (`data-density` on <html>), so it applies right away.
  const [density, setDensity] = useDensity();

  function set<Key extends keyof Values>(key: Key, value: Values[Key]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function save(event: FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Fix the highlighted fields first");
      return;
    }
    toast.success("Settings saved");
  }

  return (
    <DemoSection
      title="Settings form"
      description="Fields, input groups, selects, switches and a slider across three tabs. Clear the name to see an error."
      className="flex-col items-stretch"
    >
      <form onSubmit={save} className="flex max-w-xl flex-col gap-6" noValidate>
        <Tabs defaultValue="profile">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="pt-4">
            <FieldGroup>
              <Field data-invalid={errors.name ? true : undefined}>
                <FieldLabel htmlFor="settings-name">Name</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="settings-name"
                    value={values.name}
                    aria-invalid={errors.name ? true : undefined}
                    onChange={(event) => set("name", event.target.value)}
                  />
                </InputGroup>
                <FieldError>{errors.name}</FieldError>
              </Field>
              <Field data-invalid={errors.email ? true : undefined}>
                <FieldLabel htmlFor="settings-email">Email</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Mail01Icon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="settings-email"
                    type="email"
                    value={values.email}
                    aria-invalid={errors.email ? true : undefined}
                    onChange={(event) => set("email", event.target.value)}
                  />
                </InputGroup>
                <FieldError>{errors.email}</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="settings-handle">Profile address</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>bb-ui.dev/</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    id="settings-handle"
                    value={values.handle}
                    onChange={(event) => set("handle", event.target.value)}
                  />
                </InputGroup>
                <FieldDescription>This is the public link to your profile.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="settings-bio">Bio</FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    id="settings-bio"
                    rows={3}
                    maxLength={160}
                    value={values.bio}
                    onChange={(event) => set("bio", event.target.value)}
                  />
                  <InputGroupAddon align="block-end">
                    <InputGroupText className="ml-auto">{values.bio.length} / 160</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </FieldGroup>
          </TabsContent>

          <TabsContent value="preferences" className="pt-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="settings-language">Language</FieldLabel>
                <Select
                  items={languages}
                  value={values.language}
                  onValueChange={(value) => set("language", value ?? "en")}
                >
                  <SelectTrigger id="settings-language" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="settings-timezone">Time zone</FieldLabel>
                <Select
                  items={timezones}
                  value={values.timezone}
                  onValueChange={(value) => set("timezone", value ?? "utc")}
                >
                  <SelectTrigger id="settings-timezone" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="settings-font-size">Text size</FieldLabel>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {values.fontSize}px
                  </span>
                </div>
                <Slider
                  id="settings-font-size"
                  aria-label="Text size"
                  min={12}
                  max={20}
                  step={1}
                  value={values.fontSize}
                  onValueChange={(value) => set("fontSize", value)}
                />
              </Field>
              <FieldSet>
                <FieldLegend variant="label">Density</FieldLegend>
                <FieldDescription>Applies right away to this whole site.</FieldDescription>
                <RadioGroup value={density} onValueChange={(value) => setDensity(value as Density)}>
                  {densityOptions.map((item) => (
                    <Field key={item.value} orientation="horizontal">
                      <RadioGroupItem value={item.value} id={`settings-density-${item.value}`} />
                      <FieldContent>
                        <FieldLabel htmlFor={`settings-density-${item.value}`}>
                          {item.label}
                        </FieldLabel>
                        <FieldDescription>{item.description}</FieldDescription>
                      </FieldContent>
                    </Field>
                  ))}
                </RadioGroup>
              </FieldSet>
            </FieldGroup>
          </TabsContent>

          <TabsContent value="notifications" className="pt-4">
            <FieldGroup>
              {notificationOptions.map((item) => (
                <Field key={item.id} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={`settings-notify-${item.id}`}>{item.label}</FieldLabel>
                    <FieldDescription>{item.description}</FieldDescription>
                  </FieldContent>
                  <Switch
                    id={`settings-notify-${item.id}`}
                    checked={values.notifications[item.id]}
                    onCheckedChange={(checked) =>
                      set("notifications", { ...values.notifications, [item.id]: checked })
                    }
                  />
                </Field>
              ))}
            </FieldGroup>
          </TabsContent>
        </Tabs>

        <div className="flex gap-2">
          <Button type="submit">Save changes</Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setValues(initial);
              setErrors({});
              setDensity("default");
            }}
          >
            Reset
          </Button>
        </div>
      </form>
    </DemoSection>
  );
}
