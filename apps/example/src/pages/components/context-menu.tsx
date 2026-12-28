import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@pp-techs/bb-ui/components/context-menu";

import { DemoSection } from "../../components/demo-section";

export function ContextMenuPage() {
  const [showBookmarks, setShowBookmarks] = useState(true);
  const [person, setPerson] = useState("ada");

  return (
    <DemoSection
      title="Context menu"
      description="A menu that opens on right click (or a long press on touch screens)."
    >
      <ContextMenu>
        <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-lg border border-dashed border-control text-sm text-muted-foreground">
          Right click here
        </ContextMenuTrigger>
        <ContextMenuContent className="w-56">
          <ContextMenuGroup>
            <ContextMenuItem>
              Back
              <ContextMenuShortcut>Alt ←</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              Forward
              <ContextMenuShortcut>Alt →</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              Reload
              <ContextMenuShortcut>Ctrl R</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSub>
            <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Save page as...</ContextMenuItem>
              <ContextMenuItem>Developer tools</ContextMenuItem>
              <ContextMenuItem variant="destructive">Clear history</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
            Show bookmarks
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
            <ContextMenuLabel>People</ContextMenuLabel>
            <ContextMenuRadioItem value="ada">Ada Lovelace</ContextMenuRadioItem>
            <ContextMenuRadioItem value="grace">Grace Hopper</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
    </DemoSection>
  );
}
