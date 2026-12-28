import { useState } from "react";
import { Slider } from "@pp-techs/bb-ui/components/slider";

import { DemoSection } from "../../components/demo-section";

export function SliderPage() {
  const [volume, setVolume] = useState(40);
  const [price, setPrice] = useState([20, 70]);
  return (
    <DemoSection
      title="Slider"
      description="Pick a number, or a range when the value is an array."
      className="max-w-md flex-col items-stretch"
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span>Volume</span>
          <span className="text-muted-foreground tabular-nums">{volume}</span>
        </div>
        <Slider aria-label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm">Stepped (every 25)</span>
        <Slider aria-label="Stepped" defaultValue={50} min={0} max={100} step={25} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span>Price range</span>
          <span className="text-muted-foreground tabular-nums">{price.join(" – ")}</span>
        </div>
        <Slider
          aria-label="Price range"
          getAriaLabel={(index) => (index ? "Highest price" : "Lowest price")}
          value={price}
          onValueChange={setPrice}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm">Vertical</span>
        <Slider aria-label="Vertical" defaultValue={60} orientation="vertical" className="h-40" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm">Disabled</span>
        <Slider aria-label="Disabled" defaultValue={30} disabled />
      </div>
    </DemoSection>
  );
}
