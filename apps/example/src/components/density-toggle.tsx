import { ListIcon, Menu01Icon, SquareIcon, TypeIcon } from "@pp-techs/bb-ui/icons";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@pp-techs/bb-ui/components/dropdown-menu";

import { densityOptions, useDensity, type Density } from "../lib/use-density";

const icons = { dense: TypeIcon, compact: Menu01Icon, default: ListIcon, large: SquareIcon };

/** Dense, compact, default or large for the whole site: `data-density` on <html>, saved in localStorage. */
export function DensityToggle() {
  const [density, setDensity] = useDensity();
  const Icon = icons[density];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" />}>
        <Icon />
        <span className="sr-only">Change density</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={density}
            onValueChange={(value) => setDensity(value as Density)}
          >
            {densityOptions.map((option) => {
              const OptionIcon = icons[option.value];
              return (
                <DropdownMenuRadioItem key={option.value} value={option.value}>
                  <OptionIcon /> {option.label}
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
