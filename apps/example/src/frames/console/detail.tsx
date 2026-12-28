import { FileTextIcon, MoreHorizontalIcon } from "@pp-techs/bb-ui/icons";
import { Avatar, AvatarFallback } from "@pp-techs/bb-ui/components/avatar";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@pp-techs/bb-ui/components/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@pp-techs/bb-ui/components/empty";
import { PageHeader, PageHeaderBack } from "@pp-techs/bb-ui/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

import type { Person } from "../../data/people";
import { Facts, StatusBadge } from "./parts";

/** One record: a way back, what it is and its state, then cards. */
export function DetailPage({ person }: { person: Person }) {
  return (
    <>
      <PageHeader
        back={<PageHeaderBack href="#/frame-console/people">People</PageHeaderBack>}
        leading={
          <Avatar size="lg" aria-hidden>
            <AvatarFallback>
              {person.name
                .split(" ")
                .map((word) => word[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        }
        title={person.name}
        meta={<StatusBadge status={person.status} />}
        description={`${person.title} · ${person.department} · ${person.id}`}
        actions={
          <>
            <Button variant="secondary" size="icon" aria-label="More">
              <MoreHorizontalIcon />
            </Button>
            <Button variant="secondary">Change position</Button>
            <Button>Edit profile</Button>
          </>
        }
      />
      <Tabs defaultValue="profile" className="gap-6">
        <TabsList variant="line">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <div className="grid items-start gap-6 lg:grid-cols-3">
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <Facts
                    items={[
                      ["Employee number", person.id],
                      ["Work email", person.email],
                      ["Title", person.title],
                      ["Department", person.department],
                      ["Joined", person.joined],
                      ["Kind of work", "Full time"],
                    ]}
                  />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Private</CardTitle>
                  <CardDescription>Only HR and this person can see it</CardDescription>
                </CardHeader>
                <CardContent>
                  <Facts
                    items={[
                      ["Phone", "0900 000 000"],
                      [
                        "Bank account",
                        <span key="none" className="font-normal text-muted-foreground">
                          Not filled in
                        </span>,
                      ],
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Positions</CardTitle>
                <CardDescription>Newest first</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-1">
                <p className="text-xs text-muted-foreground">Since {person.joined}</p>
                <p className="text-sm font-medium">{person.title}</p>
                <p className="text-sm text-muted-foreground">{person.department}</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="contracts">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileTextIcon />
              </EmptyMedia>
              <EmptyTitle>No contract yet</EmptyTitle>
              <EmptyDescription>Contracts of this person will be listed here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </TabsContent>
      </Tabs>
    </>
  );
}
