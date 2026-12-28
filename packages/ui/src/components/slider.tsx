import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";

/**
 * One thumb, or one for each number when the value is an array. `aria-label` names a single thumb;
 * with several it names the group, and `getAriaLabel` names each of them.
 */
function Slider<Value extends number | readonly number[]>({
  className,
  defaultValue,
  value,
  "aria-label": ariaLabel,
  getAriaLabel,
  ...props
}: SliderPrimitive.Root.Props<Value> & Pick<SliderPrimitive.Thumb.Props, "getAriaLabel">) {
  const values = value ?? defaultValue;
  const thumbs = Array.isArray(values) ? values.length : 1;

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      thumbAlignment="edge"
      defaultValue={defaultValue}
      value={value}
      aria-label={thumbs > 1 ? ariaLabel : undefined}
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      {...props}
    >
      {/* As tall as the thumb and a little more, so that it is easy to press. */}
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex touch-none items-center select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-horizontal:h-5 data-horizontal:w-full data-vertical:h-full data-vertical:min-h-40 data-vertical:w-5 data-vertical:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow rounded-full bg-border select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-full bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
          {Array.from({ length: thumbs }, (_, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              aria-label={thumbs > 1 ? undefined : ariaLabel}
              getAriaLabel={getAriaLabel}
              className="block size-4 shrink-0 rounded-full bg-white shadow-md ring-1 ring-black/10 transition-shadow duration-200 outline-none select-none hover:ring-3 hover:ring-ring-soft has-focus-visible:ring-3 has-focus-visible:ring-ring-soft"
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
