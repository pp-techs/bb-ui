import { DirectionProvider } from "@pp-techs/bb-ui/components/direction";
import { Slider } from "@pp-techs/bb-ui/components/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

import { DemoSection } from "../../components/demo-section";

function Sample({ label }: { label: string }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <span className="text-sm font-medium">{label}</span>
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
          <TabsTrigger value="three">Three</TabsTrigger>
        </TabsList>
        <TabsContent value="one" className="text-muted-foreground">
          Arrow keys move focus in the reading direction.
        </TabsContent>
        <TabsContent value="two" className="text-muted-foreground">
          The second panel.
        </TabsContent>
        <TabsContent value="three" className="text-muted-foreground">
          The third panel.
        </TabsContent>
      </Tabs>
      <Slider aria-label={label} defaultValue={35} />
    </div>
  );
}

export function DirectionPage() {
  return (
    <DemoSection
      title="Direction"
      description="`DirectionProvider` tells Base UI components which way to lay out and navigate; set `dir` on the subtree as well."
      className="grid items-start gap-8 md:grid-cols-2"
    >
      <DirectionProvider direction="ltr">
        <div dir="ltr">
          <Sample label="Left to right" />
        </div>
      </DirectionProvider>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Sample label="Right to left" />
        </div>
      </DirectionProvider>
    </DemoSection>
  );
}
