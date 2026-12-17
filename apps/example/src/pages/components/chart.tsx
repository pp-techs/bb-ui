import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@pp-techs/bb-ui/components/chart";

import { DemoSection } from "../../components/demo-section";

const data = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ChartPage() {
  return (
    <>
      <DemoSection
        title="Bar chart"
        description="Series colours come from the config; hover a bar for the tooltip."
        className="items-start"
      >
        <ChartContainer config={config} className="min-h-48 w-full max-w-lg">
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </DemoSection>
      <DemoSection
        title="Line chart"
        description='`indicator="line"` changes the tooltip marker.'
        className="items-start"
      >
        <ChartContainer config={config} className="min-h-48 w-full max-w-lg">
          <LineChart accessibilityLayer data={data} margin={{ left: 12, right: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <Line dataKey="desktop" type="monotone" stroke="var(--color-desktop)" dot={false} />
            <Line dataKey="mobile" type="monotone" stroke="var(--color-mobile)" dot={false} />
          </LineChart>
        </ChartContainer>
      </DemoSection>
    </>
  );
}
