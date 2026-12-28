import { Kbd, KbdGroup } from "@pp-techs/bb-ui/components/kbd";

import { DemoSection } from "../../components/demo-section";

export function KbdPage() {
  return (
    <DemoSection title="Kbd" description="A key cap for showing a keyboard shortcut.">
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>B</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span className="text-sm text-muted-foreground">+</span>
        <Kbd>Shift</Kbd>
        <span className="text-sm text-muted-foreground">+</span>
        <Kbd>P</Kbd>
      </KbdGroup>
    </DemoSection>
  );
}
