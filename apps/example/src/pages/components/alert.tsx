import {
  AlertCircleIcon,
  TriangleAlertIcon,
  CheckmarkCircle02Icon,
  InfoIcon,
} from "@pp-techs/bb-ui/icons";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@pp-techs/bb-ui/components/alert";
import { Button } from "@pp-techs/bb-ui/components/button";

import { DemoSection } from "../../components/demo-section";

export function AlertPage() {
  return (
    <DemoSection
      title="Alert"
      description="A callout for a message that stays on the page, in a neutral style and four statuses."
      className="flex-col items-stretch"
    >
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          Your workspace moves to the new billing plan on 1 March.
        </AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon />
        <AlertTitle>A new version is ready</AlertTitle>
        <AlertDescription>Reload the page to use it.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckmarkCircle02Icon />
        <AlertTitle>The domain is connected</AlertTitle>
        <AlertDescription>People can open the site at its own address now.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Less than 20% of the budget is left</AlertTitle>
        <AlertDescription>Top up so everyone can keep working.</AlertDescription>
        <AlertAction>
          <Button size="sm" variant="secondary">
            Top up
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>We could not charge the card ending in 4242.</AlertDescription>
        <AlertAction>
          <Button size="sm" variant="secondary">
            Update card
          </Button>
        </AlertAction>
      </Alert>
      <Alert>
        <AlertTitle>Without an icon</AlertTitle>
        <AlertDescription>
          The title and the description stay aligned to the left edge.
        </AlertDescription>
      </Alert>
    </DemoSection>
  );
}
