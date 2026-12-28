import { PlusIcon, UsersIcon } from "@pp-techs/bb-ui/icons";
import { Avatar, AvatarFallback } from "@pp-techs/bb-ui/components/avatar";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import { PageHeader, PageHeaderBack } from "@pp-techs/bb-ui/components/page-header";

import { DemoSection } from "../../components/demo-section";

export function PageHeaderPage() {
  return (
    <>
      <DemoSection
        title="Page header"
        description="The top of every page: a compact title, one line on what the page is for, and the page's actions."
        className="block"
      >
        <PageHeader
          title="Members"
          description="People who can sign in to this organization."
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button>
                <PlusIcon data-icon="inline-start" />
                Invite member
              </Button>
            </>
          }
        />
      </DemoSection>
      <DemoSection
        title="Detail page"
        description="`back` links one level up, `leading` puts an avatar or icon in front, `meta` holds status badges."
        className="block"
      >
        <PageHeader
          back={<PageHeaderBack href="#/page-header">Members</PageHeaderBack>}
          leading={
            <Avatar size="lg">
              <AvatarFallback>LA</AvatarFallback>
            </Avatar>
          }
          title="Lan Anh"
          meta={<Badge variant="success">Active</Badge>}
          description="lan.anh@example.com"
          actions={<Button variant="secondary">Edit</Button>}
        />
      </DemoSection>
      <DemoSection
        title="With an icon"
        description="Any element works as `leading`."
        className="block"
      >
        <PageHeader
          leading={<UsersIcon className="size-5 text-muted-foreground" aria-hidden />}
          title="Departments"
          meta={<Badge variant="secondary">12</Badge>}
        />
      </DemoSection>
    </>
  );
}
