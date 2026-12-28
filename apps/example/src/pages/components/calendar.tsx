import { useState } from "react";
import { Calendar } from "@pp-techs/bb-ui/components/calendar";

import { DemoSection } from "../../components/demo-section";

export function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return (
    <DemoSection
      title="Calendar"
      description="A month grid built on react-day-picker; pick a day or move through months."
      className="flex-col items-start"
    >
      <div className="w-full max-w-72 rounded-xl bg-card p-3">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </div>
      <p className="text-sm text-muted-foreground">
        Selected: {date ? date.toLocaleDateString("en-US", { dateStyle: "full" }) : "none"}
      </p>
    </DemoSection>
  );
}
