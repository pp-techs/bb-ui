import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@pp-techs/bb-ui/components/avatar";

import { DemoSection } from "../../components/demo-section";

export function AvatarPage() {
  return (
    <>
      <DemoSection
        title="Avatar"
        description="An image that falls back to initials when it cannot load."
      >
        <Avatar size="sm">
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src="/missing-image.png" alt="Missing" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </DemoSection>
      <DemoSection title="Badge" description="A small status dot in the corner.">
        <Avatar size="sm">
          <AvatarFallback>SM</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <Avatar>
          <AvatarFallback>DF</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>LG</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      </DemoSection>
      <DemoSection title="Group" description="Overlapping avatars with a count for the rest.">
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>BK</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>CM</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </DemoSection>
    </>
  );
}
