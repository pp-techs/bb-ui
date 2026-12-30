import { AlarmClockIcon, Calendar04Icon, InboxIcon, UsersIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@pp-techs/bb-ui/components/card";
import { PageHeader } from "@pp-techs/bb-ui/components/page-header";
import { Progress, ProgressLabel } from "@pp-techs/bb-ui/components/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pp-techs/bb-ui/components/table";

import { people, requests } from "../../data/people";
import { PersonCell, Section, StatCard } from "./parts";

export function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Good morning, Ada"
        description="Here is what needs you today."
        actions={<Button>Ask for leave</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="People"
          value={people.length}
          hint="2 joined this month"
          icon={<UsersIcon />}
        />
        <StatCard
          label="Waiting for you"
          value={requests.length}
          hint="Leave and time requests"
          icon={<InboxIcon />}
        />
        <StatCard
          label="Annual leave"
          value="8 days"
          hint="4 taken, 0 waiting"
          icon={<Calendar04Icon />}
        />
        <StatCard
          label="Late this month"
          value="1 time"
          hint="12 minutes in all"
          icon={<AlarmClockIcon />}
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Section
            title="Waiting for you"
            count={requests.length}
            actions={
              <Button variant="secondary" size="sm">
                See all
              </Button>
            }
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Who</TableHead>
                  <TableHead>When</TableHead>
                  <TableHead className="w-0">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <PersonCell name={request.person} sub={request.what} />
                    </TableCell>
                    <TableCell>{request.when}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button variant="secondary" size="sm">
                          Decline
                        </Button>
                        <Button variant="secondary" size="sm">
                          Approve
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Section>
        </div>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Your days off</CardTitle>
            <CardDescription>Until 31 December</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {[
              ["Annual leave", 8, 12],
              ["Sick leave", 27, 30],
            ].map(([name, left, total]) => (
              <Progress key={name} value={(Number(left) / Number(total)) * 100}>
                <ProgressLabel>{name}</ProgressLabel>
                <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                  {left} of {total} days left
                </span>
              </Progress>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
