import { ArrowRight02Icon, Mail01Icon, PlusIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";

import { DemoSection } from "../../components/demo-section";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["sm", "default", "lg"] as const;
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

export function ButtonPage() {
  return (
    <>
      <DemoSection title="Button" description="Six variants; every one is also shown disabled.">
        {variants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <div className="flex basis-full flex-wrap gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variant}
            </Button>
          ))}
        </div>
      </DemoSection>
      <DemoSection
        title="Button sizes"
        description="Text sizes (`sm` and `default` are 28px, `lg` is 36px) and four square icon sizes."
      >
        {sizes.map((size) => (
          <Button key={size} size={size}>
            {size}
          </Button>
        ))}
        <div className="flex basis-full flex-wrap items-center gap-3">
          {iconSizes.map((size) => (
            <Button key={size} size={size} variant="secondary" aria-label={size}>
              <PlusIcon />
            </Button>
          ))}
        </div>
      </DemoSection>
      <DemoSection
        title="Button with icons and states"
        description="An icon marks its side with `data-icon`; a spinner shows work in progress."
      >
        <Button>
          <Mail01Icon data-icon="inline-start" />
          Send email
        </Button>
        <Button variant="secondary">
          Continue
          <ArrowRight02Icon data-icon="inline-end" />
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
        <Button variant="secondary" aria-invalid>
          Invalid
        </Button>
      </DemoSection>
    </>
  );
}
