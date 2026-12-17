import { AspectRatio } from "@pp-techs/bb-ui/components/aspect-ratio";

import { DemoSection } from "../../components/demo-section";

export function AspectRatioPage() {
  return (
    <DemoSection
      title="Aspect ratio"
      description="Keeps a box at a fixed width to height ratio at any size."
      className="items-start gap-6"
    >
      {[
        { ratio: 16 / 9, label: "16 / 9", width: "w-72" },
        { ratio: 1, label: "1 / 1", width: "w-40" },
        { ratio: 4 / 3, label: "4 / 3", width: "w-56" },
      ].map((item) => (
        <AspectRatio
          key={item.label}
          ratio={item.ratio}
          className={`${item.width} flex items-center justify-center rounded-2xl bg-muted text-sm text-muted-foreground`}
        >
          {item.label}
        </AspectRatio>
      ))}
    </DemoSection>
  );
}
