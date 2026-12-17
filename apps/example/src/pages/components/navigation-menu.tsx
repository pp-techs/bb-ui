import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@pp-techs/bb-ui/components/navigation-menu";

import { DemoSection } from "../../components/demo-section";

const components = [
  { title: "Alert dialog", description: "A modal that interrupts for an important choice." },
  { title: "Hover card", description: "A preview shown when hovering a link." },
  { title: "Progress", description: "Shows how far a task has got." },
  { title: "Tabs", description: "Layered sections of content, one at a time." },
];

export function NavigationMenuPage() {
  return (
    <DemoSection
      title="Navigation menu"
      description="Top-level navigation where triggers open a shared popup; plain links sit beside them."
      className="min-h-72 items-start"
    >
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-72 gap-1">
                <li>
                  <NavigationMenuLink href="#" className="flex-col items-start gap-0.5">
                    <span className="font-medium">Introduction</span>
                    <span className="text-muted-foreground">
                      Reusable components built on Base UI.
                    </span>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#" className="flex-col items-start gap-0.5">
                    <span className="font-medium">Installation</span>
                    <span className="text-muted-foreground">How to install and set up.</span>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-96 gap-1 sm:grid-cols-2">
                {components.map((component) => (
                  <li key={component.title}>
                    <NavigationMenuLink href="#" className="flex-col items-start gap-0.5">
                      <span className="font-medium">{component.title}</span>
                      <span className="text-muted-foreground">{component.description}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </DemoSection>
  );
}
