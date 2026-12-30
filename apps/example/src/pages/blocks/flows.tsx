import { useState, type FormEvent } from "react";
import { Folder01Icon, MoreHorizontalIcon, PlusIcon, TrashIcon } from "@pp-techs/bb-ui/icons";
import { toast } from "sonner";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@pp-techs/bb-ui/components/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@pp-techs/bb-ui/components/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@pp-techs/bb-ui/components/empty";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@pp-techs/bb-ui/components/item";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@pp-techs/bb-ui/components/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@pp-techs/bb-ui/components/sheet";
import { Textarea } from "@pp-techs/bb-ui/components/textarea";

import { DemoSection } from "../../components/demo-section";
import { initialProjects, visibilities, type Project } from "../../data/projects";

export function FlowsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState("team");
  const [description, setDescription] = useState("");

  // The project asked about stays set while the dialog fades out, so its name does not vanish.
  const [target, setTarget] = useState<Project | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [typed, setTyped] = useState("");

  function createProject(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setProjects((current) => [
      { id: `p${Date.now()}`, name: trimmed, owner: "Ada Lovelace", updated: "Just now" },
      ...current,
    ]);
    toast.success(`Created ${trimmed}`);
    setSheetOpen(false);
    setName("");
    setDescription("");
    setVisibility("team");
  }

  function askToDelete(project: Project) {
    setTarget(project);
    setTyped("");
    setConfirmOpen(true);
  }

  function deleteProject() {
    if (!target) return;
    const removed = target;
    const index = projects.findIndex((project) => project.id === removed.id);
    setProjects((current) => current.filter((project) => project.id !== removed.id));
    setConfirmOpen(false);
    toast(`Deleted ${removed.name}`, {
      action: {
        label: "Undo",
        onClick: () =>
          setProjects((current) => {
            const next = [...current];
            next.splice(Math.min(index, next.length), 0, removed);
            return next;
          }),
      },
    });
  }

  return (
    <DemoSection
      title="Confirm dialog and sheet flow"
      description="Create a project in a sheet, then delete one from its menu through a dialog that asks you to type the name."
      className="flex-col items-stretch gap-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Projects ({projects.length})</h3>
        <Button size="sm" onClick={() => setSheetOpen(true)}>
          <PlusIcon data-icon="inline-start" />
          New project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Folder01Icon />
            </EmptyMedia>
            <EmptyTitle>No projects</EmptyTitle>
            <EmptyDescription>Create one with the button above.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ItemGroup>
          {projects.map((project) => (
            <Item key={project.id} variant="outline">
              <ItemMedia variant="icon">
                <Folder01Icon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{project.name}</ItemTitle>
                <ItemDescription>
                  {project.owner}, updated {project.updated}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Actions for ${project.name}`}
                      />
                    }
                  >
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Open</DropdownMenuItem>
                    <DropdownMenuItem>Rename</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive" onClick={() => askToDelete(project)}>
                      <TrashIcon />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent>
          <form onSubmit={createProject} className="flex h-full min-h-0 flex-col">
            <SheetHeader>
              <SheetTitle>New project</SheetTitle>
              <SheetDescription>Give it a name and choose who can see it.</SheetDescription>
            </SheetHeader>
            <FieldGroup className="px-6">
              <Field>
                <FieldLabel htmlFor="flow-name">Name</FieldLabel>
                <Input
                  id="flow-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Spring campaign"
                  autoComplete="off"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="flow-visibility">Who can see it</FieldLabel>
                <Select
                  items={visibilities}
                  value={visibility}
                  onValueChange={(value) => setVisibility(value ?? "team")}
                >
                  <SelectTrigger id="flow-visibility" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {visibilities.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="flow-description">Description</FieldLabel>
                <Textarea
                  id="flow-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
                <FieldDescription>Optional. Shown at the top of the project.</FieldDescription>
              </Field>
            </FieldGroup>
            <SheetFooter>
              <Button type="submit" disabled={!name.trim()}>
                Create project
              </Button>
              <SheetClose render={<Button type="button" variant="secondary" />}>Cancel</SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {target?.name}?</DialogTitle>
            <DialogDescription>
              This removes the project and everything in it. You can undo it for a few seconds.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="flow-confirm">Type {target?.name} to confirm</FieldLabel>
            <Input
              id="flow-confirm"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
            />
          </Field>
          <DialogFooter showCloseButton closeLabel="Cancel">
            <Button variant="destructive" disabled={typed !== target?.name} onClick={deleteProject}>
              Delete project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DemoSection>
  );
}
