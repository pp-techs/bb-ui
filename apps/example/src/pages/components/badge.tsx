import { CheckIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";

import { DemoSection } from "../../components/demo-section";

export function BadgePage() {
  return (
    <>
      <DemoSection
        title="Badge"
        description="A small label for a status or a count, in nine variants. `success`, `warning`, `destructive` and `info` are for statuses: paid, expiring, failed, in progress."
      >
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="ghost">Ghost</Badge>
        <Badge variant="link">Link</Badge>
      </DemoSection>
      <DemoSection
        title="Badge with an icon or as a link"
        description="Icons take their size from the badge; `render` turns it into any element, such as a link."
      >
        <Badge variant="secondary">
          <CheckIcon data-icon="inline-start" />
          Verified
        </Badge>
        <Badge render={<a href="#/badge" />} variant="outline">
          A link badge
        </Badge>
      </DemoSection>
    </>
  );
}
