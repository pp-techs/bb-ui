import { useEffect, useState } from "react";
import { Progress, ProgressLabel, ProgressValue } from "@pp-techs/bb-ui/components/progress";

import { DemoSection } from "../../components/demo-section";

export function ProgressPage() {
  const [value, setValue] = useState(13);

  useEffect(() => {
    const timer = setTimeout(() => setValue(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DemoSection
      title="Progress"
      description="A bar showing how far a task has got; the label and value are optional parts."
      className="max-w-md flex-col items-stretch gap-6"
    >
      <Progress value={value} aria-label="Upload progress" />
      <Progress value={value}>
        <ProgressLabel>Uploading</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={100}>
        <ProgressLabel>Complete</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null}>
        <ProgressLabel>Indeterminate</ProgressLabel>
      </Progress>
    </DemoSection>
  );
}
