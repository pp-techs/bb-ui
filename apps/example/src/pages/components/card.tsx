import { MoreHorizontalIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@pp-techs/bb-ui/components/card";

import { DemoSection } from "../../components/demo-section";

export function CardPage() {
  return (
    <>
      <DemoSection
        title="Card"
        description="A surface with a header, a body and a footer; an action sits in the header corner."
        className="items-start"
      >
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Project Atlas</CardTitle>
            <CardDescription>Shared files and notes for the design team.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="icon" aria-label="More">
                <MoreHorizontalIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            24 files, last changed two hours ago.
          </CardContent>
          <CardFooter className="gap-2">
            <Button>Open</Button>
            <Button variant="secondary">Share</Button>
          </CardFooter>
        </Card>
      </DemoSection>
      <DemoSection
        title="Small card"
        description='`size="sm"` tightens the spacing.'
        className="items-start"
      >
        <Card size="sm" className="w-full max-w-xs">
          <CardHeader>
            <CardTitle>Storage</CardTitle>
            <CardDescription>6.2 GB of 10 GB used.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button size="sm" variant="secondary">
              Upgrade
            </Button>
          </CardFooter>
        </Card>
      </DemoSection>
    </>
  );
}
