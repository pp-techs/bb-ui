import { useEffect, useState } from "react";
import { Calendar04Icon, Settings01Icon, StarIcon, UserIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@pp-techs/bb-ui/components/command";
import { Kbd, KbdGroup } from "@pp-techs/bb-ui/components/kbd";

import { DemoSection } from "../../components/demo-section";

function Commands() {
  return (
    <>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <Calendar04Icon />
            Calendar
          </CommandItem>
          <CommandItem>
            <StarIcon />
            Search emoji
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>Ctrl P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings01Icon />
            Settings
            <CommandShortcut>Ctrl S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  );
}

export function CommandPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <DemoSection
        title="Command"
        description="A searchable list of actions, filtered as you type (built on cmdk)."
      >
        <Command className="max-w-sm shadow-sm">
          <Commands />
        </Command>
      </DemoSection>
      <DemoSection
        title="Command dialog"
        description="The same list in a dialog; it also opens with Ctrl K or Cmd K on this page."
      >
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open the palette
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <Commands />
          </Command>
        </CommandDialog>
      </DemoSection>
    </>
  );
}
