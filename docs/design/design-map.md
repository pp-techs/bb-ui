<!-- dsfp:0049eghh -->
<!-- djp-figma design-map v1 -->
# Design map

| Key | Value |
|---|---|
| Figma file | BB UI |
| Stack | react |
| Design dir | docs/design |
| Token output | packages/ui/src/styles/tokens.generated.css |
| Components dir | packages/ui/src/components |
| Mapped at | 2026-12-29 |

Figma is the source. Where a name existed on both sides with two values, the Figma value won (decided 2026-12-28) and `packages/ui/src/styles/globals.css` was changed by hand. Two things differ on purpose: Figma cannot set weight 435, so the text of buttons and menu rows is Regular there; and an icon in a 20px box is drawn as a 17px icon with 1.5px more padding and gap. Base colours are written by `vp run build-tokens`; what a colour is for lives in `globals.css`.

## Tokens
| Kind | Collection | Figma token | Mode | Code reference | Origin |
|---|---|---|---|---|---|
| variable | Semantic | background | Light | `var(--background)` | existing |
| variable | Semantic | background | Dark | `var(--background)` | existing |
| variable | Semantic | card | Light | `var(--card)` | existing |
| variable | Semantic | card | Dark | `var(--card)` | existing |
| variable | Semantic | popover | Light | `var(--popover)` | existing |
| variable | Semantic | popover | Dark | `var(--popover)` | existing |
| variable | Semantic | muted | Light | `var(--muted)` | existing |
| variable | Semantic | muted | Dark | `var(--muted)` | existing |
| variable | Semantic | accent | Light | `var(--accent)` | existing |
| variable | Semantic | accent | Dark | `var(--accent)` | existing |
| variable | Semantic | foreground | Light | `var(--foreground)` | existing |
| variable | Semantic | foreground | Dark | `var(--foreground)` | existing |
| variable | Semantic | muted-foreground | Light | `var(--muted-foreground)` | existing |
| variable | Semantic | muted-foreground | Dark | `var(--muted-foreground)` | existing |
| variable | Semantic | border | Light | `var(--border)` | existing |
| variable | Semantic | border | Dark | `var(--border)` | existing |
| variable | Semantic | control | Light | `var(--control)` | existing |
| variable | Semantic | control | Dark | `var(--control)` | existing |
| variable | Semantic | primary | Light | `var(--primary)` | existing |
| variable | Semantic | primary | Dark | `var(--primary)` | existing |
| variable | Semantic | primary-hover | Light | `var(--primary-hover)` (follows `--primary`) | existing |
| variable | Semantic | primary-hover | Dark | `var(--primary-hover)` (follows `--primary`) | existing |
| variable | Semantic | primary-foreground | Light | `var(--primary-foreground)` | existing |
| variable | Semantic | primary-foreground | Dark | `var(--primary-foreground)` | existing |
| variable | Semantic | link | Light | `var(--link)` (follows `--primary` and `--ring`) | existing |
| variable | Semantic | link | Dark | `var(--link)` (follows `--primary` and `--ring`) | existing |
| variable | Semantic | success | Light | `var(--success)` | existing |
| variable | Semantic | success | Dark | `var(--success)` | existing |
| variable | Semantic | success-subtle | Light | `var(--success-subtle)` | existing |
| variable | Semantic | success-subtle | Dark | `var(--success-subtle)` | existing |
| variable | Semantic | warning | Light | `var(--warning)` | existing |
| variable | Semantic | warning | Dark | `var(--warning)` | existing |
| variable | Semantic | warning-subtle | Light | `var(--warning-subtle)` | existing |
| variable | Semantic | warning-subtle | Dark | `var(--warning-subtle)` | existing |
| variable | Semantic | destructive | Light | `var(--destructive)` | existing |
| variable | Semantic | destructive | Dark | `var(--destructive)` | existing |
| variable | Semantic | destructive-subtle | Light | `var(--destructive-subtle)` | existing |
| variable | Semantic | destructive-subtle | Dark | `var(--destructive-subtle)` | existing |
| variable | Semantic | info | Light | `var(--info)` | existing |
| variable | Semantic | info | Dark | `var(--info)` | existing |
| variable | Semantic | info-subtle | Light | `var(--info-subtle)` | existing |
| variable | Semantic | info-subtle | Dark | `var(--info-subtle)` | existing |
| variable | Semantic | ring | Light | `var(--ring)` | existing |
| variable | Semantic | ring | Dark | `var(--ring)` | existing |
| variable | Semantic | overlay | Light | `var(--overlay)` | existing |
| variable | Semantic | overlay | Dark | `var(--overlay)` | existing |
| variable | Semantic | icon-accent | Light | no code token: icons are in one colour | unmapped |
| variable | Semantic | icon-accent | Dark | no code token: icons are in one colour | unmapped |
| variable | Semantic | card-foreground | Light | `var(--card-foreground)` | existing |
| variable | Semantic | card-foreground | Dark | `var(--card-foreground)` | existing |
| variable | Semantic | popover-foreground | Light | `var(--popover-foreground)` | existing |
| variable | Semantic | popover-foreground | Dark | `var(--popover-foreground)` | existing |
| variable | Semantic | secondary | Light | `var(--secondary)` | existing |
| variable | Semantic | secondary | Dark | `var(--secondary)` | existing |
| variable | Semantic | secondary-hover | Light | `var(--secondary-hover)` (`--secondary` with 5% `--foreground`) | existing |
| variable | Semantic | secondary-hover | Dark | `var(--secondary-hover)` (`--secondary` with 5% `--foreground`) | existing |
| variable | Semantic | secondary-foreground | Light | `var(--secondary-foreground)` | existing |
| variable | Semantic | secondary-foreground | Dark | `var(--secondary-foreground)` | existing |
| variable | Semantic | accent-foreground | Light | `var(--accent-foreground)` | existing |
| variable | Semantic | accent-foreground | Dark | `var(--accent-foreground)` | existing |
| variable | Semantic | destructive-subtle-hover | Light | `var(--destructive-subtle-hover)` | existing |
| variable | Semantic | destructive-subtle-hover | Dark | `var(--destructive-subtle-hover)` | existing |
| variable | Semantic | sidebar | Light | `var(--sidebar)` | existing |
| variable | Semantic | sidebar | Dark | `var(--sidebar)` | existing |
| variable | Semantic | sidebar-foreground | Light | `var(--sidebar-foreground)` | existing |
| variable | Semantic | sidebar-foreground | Dark | `var(--sidebar-foreground)` | existing |
| variable | Semantic | sidebar-accent | Light | `var(--sidebar-accent)` | existing |
| variable | Semantic | sidebar-accent | Dark | `var(--sidebar-accent)` | existing |
| variable | Semantic | sidebar-accent-foreground | Light | `var(--sidebar-accent-foreground)` | existing |
| variable | Semantic | sidebar-accent-foreground | Dark | `var(--sidebar-accent-foreground)` | existing |
| variable | Semantic | sidebar-border | Light | `var(--sidebar-border)` | existing |
| variable | Semantic | sidebar-border | Dark | `var(--sidebar-border)` | existing |
| variable | Semantic | sidebar-primary | Light | `var(--sidebar-primary)` | existing |
| variable | Semantic | sidebar-primary | Dark | `var(--sidebar-primary)` | existing |
| variable | Semantic | sidebar-primary-foreground | Light | `var(--sidebar-primary-foreground)` | existing |
| variable | Semantic | sidebar-primary-foreground | Dark | `var(--sidebar-primary-foreground)` | existing |
| variable | Semantic | sidebar-ring | Light | `var(--sidebar-ring)` | existing |
| variable | Semantic | sidebar-ring | Dark | `var(--sidebar-ring)` | existing |
| variable | Semantic | chart-1 | Light | `var(--chart-1)` | existing |
| variable | Semantic | chart-1 | Dark | `var(--chart-1)` | existing |
| variable | Semantic | chart-2 | Light | `var(--chart-2)` | existing |
| variable | Semantic | chart-2 | Dark | `var(--chart-2)` | existing |
| variable | Semantic | chart-3 | Light | `var(--chart-3)` | existing |
| variable | Semantic | chart-3 | Dark | `var(--chart-3)` | existing |
| variable | Semantic | chart-4 | Light | `var(--chart-4)` | existing |
| variable | Semantic | chart-4 | Dark | `var(--chart-4)` | existing |
| variable | Semantic | chart-5 | Light | `var(--chart-5)` | existing |
| variable | Semantic | chart-5 | Dark | `var(--chart-5)` | existing |
| variable | Semantic | input | Light | `var(--input)` (`--foreground` at 5%) | existing |
| variable | Semantic | input | Dark | `var(--input)` (`--foreground` at 7%) | existing |
| variable | Semantic | ring-soft | Light | `var(--ring-soft)` (`--ring` at 25%) | existing |
| variable | Semantic | ring-soft | Dark | `var(--ring-soft)` (`--ring` at 25%) | existing |
| variable | Semantic | track | Light | `var(--track)` (`--foreground` at 10%) | existing |
| variable | Semantic | track | Dark | `var(--track)` (`--foreground` at 5%) | existing |
| variable | Semantic | raised | Light | `var(--raised)` (`--background`, dark `--foreground` at 20%) | existing |
| variable | Semantic | raised | Dark | `var(--raised)` (`--background`, dark `--foreground` at 20%) | existing |
| variable | Semantic | hairline | Light | `var(--hairline)` (`--foreground` at 8%) | existing |
| variable | Semantic | hairline | Dark | `var(--hairline)` (`--foreground` at 10%) | existing |
| variable | Typography | font-size/xs | Default | `text-xs`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/xs | Dense | `text-xs`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/sm | Default | `text-sm`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/sm | Dense | `text-sm`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/base | Default | `text-base`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/base | Dense | `text-base`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/xl | Default | `text-xl`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/xl | Dense | `text-xl`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/2xl | Default | `text-2xl`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/2xl | Dense | `text-2xl`; Dense is `data-density="dense"` | existing |
| variable | Typography | font-size/display | Default | no code token: documentation titles in Figma only | unmapped |
| variable | Typography | font-size/display | Dense | no code token: documentation titles in Figma only | unmapped |
| variable | Dimensions | spacing/1 | — | Tailwind spacing scale: `gap-1`, `p-1` | existing |
| variable | Dimensions | spacing/2 | — | Tailwind spacing scale: `gap-2`, `p-2` | existing |
| variable | Dimensions | spacing/3 | — | Tailwind spacing scale: `gap-3`, `p-3` | existing |
| variable | Dimensions | spacing/4 | — | Tailwind spacing scale: `gap-4`, `p-4` | existing |
| variable | Dimensions | spacing/6 | — | Tailwind spacing scale: `gap-6`, `p-6` | existing |
| variable | Dimensions | spacing/8 | — | Tailwind spacing scale: `gap-8`, `p-8` | existing |
| variable | Dimensions | spacing/12 | — | Tailwind spacing scale: `gap-12`, `p-12` | existing |
| variable | Dimensions | radius/sm | — | `rounded-sm` | existing |
| variable | Dimensions | radius/md | — | `rounded-md` | existing |
| variable | Dimensions | radius/lg | — | `rounded-lg` | existing |
| variable | Dimensions | radius/full | — | `rounded-full` | existing |
| variable | Dimensions | size/8 | — | Tailwind spacing scale: `h-8`, `size-8` | existing |
| variable | Dimensions | size/10 | — | Tailwind spacing scale: `h-10`, `size-10` | existing |
| variable | Dimensions | size/3 | — | Tailwind spacing scale: `h-3`, `size-3` | existing |
| variable | Dimensions | size/4 | — | Tailwind spacing scale: `h-4`, `size-4` | existing |
| variable | Dimensions | size/5 | — | Tailwind spacing scale: `h-5`, `size-5` | existing |
| variable | Dimensions | size/6 | — | Tailwind spacing scale: `h-6`, `size-6` | existing |
| variable | Dimensions | size/2 | — | Tailwind spacing scale: `h-2`, `size-2` | existing |
| variable | Dimensions | stroke/default | — | `border` | existing |
| variable | Dimensions | stroke/ring | — | `ring-3` | existing |
| variable | Dimensions | spacing/0-5 | — | Tailwind spacing scale: `gap-0.5`, `p-0.5` | existing |
| variable | Dimensions | spacing/5 | — | Tailwind spacing scale: `gap-5`, `p-5` | existing |
| variable | Dimensions | spacing/1-5 | — | Tailwind spacing scale: `gap-1.5`, `p-1.5` | existing |
| variable | Dimensions | spacing/2-5 | — | Tailwind spacing scale: `gap-2.5`, `p-2.5` | existing |
| variable | Dimensions | size/7 | — | Tailwind spacing scale: `h-7`, `size-7` | existing |
| variable | Dimensions | size/12 | — | Tailwind spacing scale: `h-12`, `size-12` | existing |
| variable | Dimensions | size/3-5 | — | Tailwind spacing scale: `h-3.5`, `size-3.5` | existing |
| variable | Dimensions | spacing/0 | — | Tailwind spacing scale: `gap-0`, `p-0` | existing |
| variable | Dimensions | radius/xl | — | `rounded-xl` | existing |
| variable | Dimensions | radius/2xl | — | `rounded-2xl` | existing |
| variable | Dimensions | radius/inner | — | `rounded-(--radius-inner)` | existing |
| variable | Primitives | blue/50 | — | `var(--blue-50)` | generated |
| variable | Primitives | blue/100 | — | `var(--blue-100)` | generated |
| variable | Primitives | blue/200 | — | `var(--blue-200)` | generated |
| variable | Primitives | blue/300 | — | `var(--blue-300)` | generated |
| variable | Primitives | blue/400 | — | `var(--blue-400)` | generated |
| variable | Primitives | blue/500 | — | `var(--blue-500)` | generated |
| variable | Primitives | blue/600 | — | `var(--blue-600)` | generated |
| variable | Primitives | blue/700 | — | `var(--blue-700)` | generated |
| variable | Primitives | blue/800 | — | `var(--blue-800)` | generated |
| variable | Primitives | blue/900 | — | `var(--blue-900)` | generated |
| variable | Primitives | blue/950 | — | `var(--blue-950)` | generated |
| variable | Primitives | red/50 | — | `var(--red-50)` | generated |
| variable | Primitives | red/100 | — | `var(--red-100)` | generated |
| variable | Primitives | red/200 | — | `var(--red-200)` | generated |
| variable | Primitives | red/300 | — | `var(--red-300)` | generated |
| variable | Primitives | red/400 | — | `var(--red-400)` | generated |
| variable | Primitives | red/500 | — | `var(--red-500)` | generated |
| variable | Primitives | red/600 | — | `var(--red-600)` | generated |
| variable | Primitives | red/700 | — | `var(--red-700)` | generated |
| variable | Primitives | red/800 | — | `var(--red-800)` | generated |
| variable | Primitives | red/900 | — | `var(--red-900)` | generated |
| variable | Primitives | red/950 | — | `var(--red-950)` | generated |
| variable | Primitives | green/50 | — | `var(--green-50)` | generated |
| variable | Primitives | green/100 | — | `var(--green-100)` | generated |
| variable | Primitives | green/200 | — | `var(--green-200)` | generated |
| variable | Primitives | green/300 | — | `var(--green-300)` | generated |
| variable | Primitives | green/400 | — | `var(--green-400)` | generated |
| variable | Primitives | green/500 | — | `var(--green-500)` | generated |
| variable | Primitives | green/600 | — | `var(--green-600)` | generated |
| variable | Primitives | green/700 | — | `var(--green-700)` | generated |
| variable | Primitives | green/800 | — | `var(--green-800)` | generated |
| variable | Primitives | green/900 | — | `var(--green-900)` | generated |
| variable | Primitives | green/950 | — | `var(--green-950)` | generated |
| variable | Primitives | amber/50 | — | `var(--amber-50)` | generated |
| variable | Primitives | amber/100 | — | `var(--amber-100)` | generated |
| variable | Primitives | amber/200 | — | `var(--amber-200)` | generated |
| variable | Primitives | amber/300 | — | `var(--amber-300)` | generated |
| variable | Primitives | amber/400 | — | `var(--amber-400)` | generated |
| variable | Primitives | amber/500 | — | `var(--amber-500)` | generated |
| variable | Primitives | amber/600 | — | `var(--amber-600)` | generated |
| variable | Primitives | amber/700 | — | `var(--amber-700)` | generated |
| variable | Primitives | amber/800 | — | `var(--amber-800)` | generated |
| variable | Primitives | amber/900 | — | `var(--amber-900)` | generated |
| variable | Primitives | amber/950 | — | `var(--amber-950)` | generated |
| variable | Primitives | violet/50 | — | `var(--violet-50)` | generated |
| variable | Primitives | violet/100 | — | `var(--violet-100)` | generated |
| variable | Primitives | violet/200 | — | `var(--violet-200)` | generated |
| variable | Primitives | violet/300 | — | `var(--violet-300)` | generated |
| variable | Primitives | violet/400 | — | `var(--violet-400)` | generated |
| variable | Primitives | violet/500 | — | `var(--violet-500)` | generated |
| variable | Primitives | violet/600 | — | `var(--violet-600)` | generated |
| variable | Primitives | violet/700 | — | `var(--violet-700)` | generated |
| variable | Primitives | violet/800 | — | `var(--violet-800)` | generated |
| variable | Primitives | violet/900 | — | `var(--violet-900)` | generated |
| variable | Primitives | violet/950 | — | `var(--violet-950)` | generated |
| variable | Primitives | gray/0 | — | `var(--gray-0)` | generated |
| variable | Primitives | gray/50 | — | `var(--gray-50)` | generated |
| variable | Primitives | gray/100 | — | `var(--gray-100)` | generated |
| variable | Primitives | gray/200 | — | `var(--gray-200)` | generated |
| variable | Primitives | gray/300 | — | `var(--gray-300)` | generated |
| variable | Primitives | gray/400 | — | `var(--gray-400)` | generated |
| variable | Primitives | gray/500 | — | `var(--gray-500)` | generated |
| variable | Primitives | gray/550 | — | `var(--gray-550)` | generated |
| variable | Primitives | gray/600 | — | `var(--gray-600)` | generated |
| variable | Primitives | gray/700 | — | `var(--gray-700)` | generated |
| variable | Primitives | gray/800 | — | `var(--gray-800)` | generated |
| variable | Primitives | gray/850 | — | `var(--gray-850)` | generated |
| variable | Primitives | gray/900 | — | `var(--gray-900)` | generated |
| variable | Primitives | gray/950 | — | `var(--gray-950)` | generated |
| variable | Primitives | gray/750 | — | `var(--gray-750)` | generated |
| variable | Primitives | gray/250 | — | `var(--gray-250)` | generated |
| variable | Primitives | gray/825 | — | `var(--gray-825)` | generated |
| variable | Primitives | gray/650 | — | `var(--gray-650)` | generated |
| variable | Primitives | gray/775 | — | `var(--gray-775)` | generated |
| text style | — | text-xs/regular | — | `text-xs font-normal` | existing |
| text style | — | text-xs/medium | — | `text-xs font-medium` | existing |
| text style | — | text-sm/regular | — | `text-sm font-normal` | existing |
| text style | — | text-sm/medium | — | `text-sm font-medium` | existing |
| text style | — | text-base/regular | — | `text-base font-normal` | existing |
| text style | — | text-base/medium | — | `text-base font-medium` | existing |
| text style | — | text-xl/semibold | — | `text-xl font-semibold` | existing |
| text style | — | text-2xl/semibold | — | `text-2xl font-semibold` | existing |
| text style | — | display/semibold | — | no code token: documentation titles in Figma only | unmapped |
| effect style | — | shadow/sm | — | `shadow-sm` | existing |
| effect style | — | shadow/md | — | `shadow-md` | existing |
| effect style | — | shadow/lg | — | `shadow-lg` | existing |

## Components
| Figma component | Variant → prop | Code component | Import |
|---|---|---|---|
| Button | variant=* → `variant`; size=default, sm, lg → `size`; state=hover, focus → the component's own `:hover`, `:focus-visible`; state=disabled → `disabled`; state=loading → `disabled` with a `Spinner` child | `Button` | `@pp-techs/bb-ui/components/button` |
| Button Icon | variant=* → `variant`; size=icon, icon-sm, icon-xs, icon-lg → `size`; state=hover, focus → the component's own `:hover`, `:focus-visible`; state=disabled → `disabled`; needs `aria-label` | `Button` | `@pp-techs/bb-ui/components/button` |
| Toggle Group | size=* → `size`; `variant="default"` | `ToggleGroup` | `@pp-techs/bb-ui/components/toggle-group` |
| Toggle Group Item | pressed=true → the item is in `value`; size comes from the group; state=disabled → `disabled` | `ToggleGroupItem` | `@pp-techs/bb-ui/components/toggle-group` |
| Field | orientation=* → `orientation`; control=* → the child control; state=invalid → `data-invalid` and `FieldError`; state=disabled → `data-disabled` | `Field, FieldLabel, FieldContent, FieldDescription, FieldError` | `@pp-techs/bb-ui/components/field` |
| Label | state=disabled → `data-disabled` on the group | `Label` | `@pp-techs/bb-ui/components/label` |
| Input | state=filled → `value`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` | `Input` | `@pp-techs/bb-ui/components/input` |
| Textarea | state=filled → `value`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` | `Textarea` | `@pp-techs/bb-ui/components/textarea` |
| Input Group | state=filled → `value`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` (on `InputGroupInput`) | `InputGroup, InputGroupAddon, InputGroupInput` | `@pp-techs/bb-ui/components/input-group` |
| Select Trigger | size=* → `size`; state=open → `open`; state=filled → `value`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` | `SelectTrigger, SelectValue` | `@pp-techs/bb-ui/components/select` |
| Select Content | — | `SelectContent` | `@pp-techs/bb-ui/components/select` |
| Select Item | selected=true → the item is the `value`; state=highlighted → keyboard or pointer; disabled → `disabled` | `SelectItem` | `@pp-techs/bb-ui/components/select` |
| Checkbox | checked=true → `checked`; checked=indeterminate → `indeterminate`; invalid → `aria-invalid`; disabled → `disabled` | `Checkbox` | `@pp-techs/bb-ui/components/checkbox` |
| Radio Group Item | checked=true → the item is the group's `value`; invalid → `aria-invalid`; disabled → `disabled` | `RadioGroup, RadioGroupItem` | `@pp-techs/bb-ui/components/radio-group` |
| Switch | size=* → `size`; checked=true → `checked`; disabled → `disabled` | `Switch` | `@pp-techs/bb-ui/components/switch` |
| Dialog | showCloseButton → `showCloseButton` | `Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter` | `@pp-techs/bb-ui/components/dialog` |
| Alert Dialog | size=* → `size` on `AlertDialogContent` | `AlertDialog and its parts` | `@pp-techs/bb-ui/components/alert-dialog` |
| Popover | — | `Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription` | `@pp-techs/bb-ui/components/popover` |
| Tooltip | — | `Tooltip, TooltipContent` | `@pp-techs/bb-ui/components/tooltip` |
| Dropdown Menu | — | `DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator` | `@pp-techs/bb-ui/components/dropdown-menu` |
| Dropdown Menu Item | variant=* → `variant`; state=highlighted → keyboard or pointer; disabled → `disabled` | `DropdownMenuItem, DropdownMenuShortcut` | `@pp-techs/bb-ui/components/dropdown-menu` |
| Command | — | `Command, CommandInput, CommandList, CommandGroup` | `@pp-techs/bb-ui/components/command` |
| Command Item | state=selected → keyboard or pointer; disabled → `disabled` | `CommandItem, CommandShortcut` | `@pp-techs/bb-ui/components/command` |
| Card | size=* → `size` | `Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter` | `@pp-techs/bb-ui/components/card` |
| Table | — | `Table, TableHeader, TableBody` | `@pp-techs/bb-ui/components/table` |
| Table Row | state=selected → `data-state="selected"` | `TableRow` | `@pp-techs/bb-ui/components/table` |
| Table Cell | type=* → the content of the cell; number is `text-right` | `TableCell` | `@pp-techs/bb-ui/components/table` |
| Table Head | align=right → `className="text-right"`; sort=* → an arrow icon in the head | `TableHead` | `@pp-techs/bb-ui/components/table` |
| Badge | variant=* → `variant` | `Badge` | `@pp-techs/bb-ui/components/badge` |
| Avatar | size=* → `size`; type=* → the child of `AvatarFallback` | `Avatar, AvatarFallback` | `@pp-techs/bb-ui/components/avatar` |
| Separator | orientation=* → `orientation` | `Separator` | `@pp-techs/bb-ui/components/separator` |
| Kbd | — | `Kbd` | `@pp-techs/bb-ui/components/kbd` |
| Alert | variant=* → `variant` | `Alert, AlertTitle, AlertDescription, AlertAction` | `@pp-techs/bb-ui/components/alert` |
| Sonner | type=default → `toast()`; other types → `toast.success()`, `.info()`, `.warning()`, `.error()`, `.loading()` | `Toaster` | `@pp-techs/bb-ui/components/sonner` |
| Empty | — | `Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent` | `@pp-techs/bb-ui/components/empty` |
| Skeleton | shape=* → `className` (size and `rounded-*`) | `Skeleton` | `@pp-techs/bb-ui/components/skeleton` |
| Spinner | — | `Spinner` | `@pp-techs/bb-ui/components/spinner` |
| App Shell | viewport=* → responsive | `AppShell, AppShellSidebar, AppShellMain, AppShellContent` | `@pp-techs/bb-ui/components/app-shell` |
| App Shell Header | viewport=* → responsive | `AppShellHeader, AppShellHeaderActions` | `@pp-techs/bb-ui/components/app-shell` |
| Sidebar | state=* → `open` on `AppShell` | `Sidebar parts in AppShellSidebar` | `@pp-techs/bb-ui/components/sidebar` |
| Sidebar Menu Button | active=true → `isActive`; collapsed=true → the sidebar is closed; disabled → `disabled` | `SidebarMenuButton` | `@pp-techs/bb-ui/components/sidebar` |
| Page Header | viewport=* → responsive; showBack, showLeading, showMeta, showActions → `back`, `leading`, `meta`, `actions` | `PageHeader, PageHeaderBack` | `@pp-techs/bb-ui/components/page-header` |
| Breadcrumb | levels=* → the number of items | `Breadcrumb and its parts` | `@pp-techs/bb-ui/components/breadcrumb` |
| Tabs List | variant=* → `variant` | `TabsList` | `@pp-techs/bb-ui/components/tabs` |
| Tabs Trigger | variant comes from the list; active=true → the tab is the `value`; disabled → `disabled` | `TabsTrigger` | `@pp-techs/bb-ui/components/tabs` |
| Toggle | variant=*, size=* → the same prop; pressed=true → `pressed`; state=focus → `:focus-visible`; disabled → `disabled` | `Toggle` | `@pp-techs/bb-ui/components/toggle` |
| Button Group | orientation=* → `orientation`; type=* → its children | `ButtonGroup, ButtonGroupSeparator, ButtonGroupText` | `@pp-techs/bb-ui/components/button-group` |
| Toggle Group Outline | `variant="outline"`; spacing=*, orientation=*, size=* → the same prop | `ToggleGroup, ToggleGroupItem` | `@pp-techs/bb-ui/components/toggle-group` |
| Native Select | size=* → `size`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` | `NativeSelect, NativeSelectOption` | `@pp-techs/bb-ui/components/native-select` |
| Combobox | state=filled → `value`; focus → `:focus-visible`; invalid → `aria-invalid`; disabled → `disabled` | `Combobox, ComboboxInput` | `@pp-techs/bb-ui/components/combobox` |
| Combobox Chips | `multiple`; state=filled → `value` | `ComboboxChips, ComboboxChip, ComboboxChipsInput` | `@pp-techs/bb-ui/components/combobox` |
| Combobox Content | state=empty → `ComboboxEmpty` | `ComboboxContent, ComboboxList, ComboboxItem, ComboboxEmpty` | `@pp-techs/bb-ui/components/combobox` |
| Input OTP | state=filled → `value`; invalid → `aria-invalid`; disabled → `disabled` | `InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator` | `@pp-techs/bb-ui/components/input-otp` |
| Slider | type=range → an array as the value; type=vertical → `orientation="vertical"`; state=focus → `:focus-visible`; disabled → `disabled` | `Slider` | `@pp-techs/bb-ui/components/slider` |
| Calendar | mode=* → `mode`, `captionLayout` | `Calendar` | `@pp-techs/bb-ui/components/calendar` |
| Questionnaire | type=* → the kind of the question | `Questionnaire and its parts` | `@pp-techs/bb-ui/components/questionnaire` |
| Input Group Addons | type=* → what is inside `InputGroupAddon` | `InputGroupAddon, InputGroupText, InputGroupButton, InputGroupTextarea` | `@pp-techs/bb-ui/components/input-group` |
| Field Choice Card | `FieldLabel` around the `Field`; checked=true → the control is checked | `Field, FieldLabel, FieldContent, FieldTitle` | `@pp-techs/bb-ui/components/field` |
| Sheet | side=* → `side` on `SheetContent` | `Sheet and its parts` | `@pp-techs/bb-ui/components/sheet` |
| Drawer | direction=* → `swipeDirection` | `Drawer and its parts` | `@pp-techs/bb-ui/components/drawer` |
| Hover Card | — | `HoverCard, HoverCardTrigger, HoverCardContent` | `@pp-techs/bb-ui/components/hover-card` |
| Context Menu | — | `ContextMenu and its parts` | `@pp-techs/bb-ui/components/context-menu` |
| Menubar, Menubar Content | open=true → a menu is open | `Menubar and its parts` | `@pp-techs/bb-ui/components/menubar` |
| Dropdown Menu Option | type=checkbox, radio, submenu → the item; checked=true → `checked` or the group's `value` | `DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSubTrigger` | `@pp-techs/bb-ui/components/dropdown-menu` |
| Accordion Item | state=open → in `value`; disabled → `disabled` | `AccordionItem, AccordionTrigger, AccordionContent` | `@pp-techs/bb-ui/components/accordion` |
| Collapsible | open=true → `open` | `Collapsible, CollapsibleTrigger, CollapsibleContent` | `@pp-techs/bb-ui/components/collapsible` |
| Item | variant=*, size=* → the same prop | `Item and its parts` | `@pp-techs/bb-ui/components/item` |
| Progress | value=* → `value` | `Progress, ProgressLabel, ProgressValue` | `@pp-techs/bb-ui/components/progress` |
| Carousel | orientation=* → `orientation`; a `Card` in it takes `m-1` | `Carousel and its parts` | `@pp-techs/bb-ui/components/carousel` |
| Chart | type=* → the Recharts chart inside | `ChartContainer` | `@pp-techs/bb-ui/components/chart` |
| Code Block | type=* → its parts; lines take `variant` | `CodeBlock and its parts` | `@pp-techs/bb-ui/components/code-block` |
| Aspect Ratio | ratio=* → `ratio` | `AspectRatio` | `@pp-techs/bb-ui/components/aspect-ratio` |
| Scroll Area | orientation=* → `orientation` on `ScrollBar` | `ScrollArea, ScrollBar` | `@pp-techs/bb-ui/components/scroll-area` |
| Resizable | orientation=* → `orientation` | `ResizablePanelGroup, ResizablePanel, ResizableHandle` | `@pp-techs/bb-ui/components/resizable` |
| Avatar Badge, Avatar Group | size=* → `size` | `AvatarBadge, AvatarGroup, AvatarGroupCount` | `@pp-techs/bb-ui/components/avatar` |
| Navigation Menu, Navigation Menu Content | open=true → an item is open | `NavigationMenu and its parts` | `@pp-techs/bb-ui/components/navigation-menu` |
| Pagination | — | `Pagination and its parts` | `@pp-techs/bb-ui/components/pagination` |
| Message | align=* → `align` | `Message, MessageAvatar, MessageContent, MessageHeader, MessageFooter` | `@pp-techs/bb-ui/components/message` |
| Bubble, Bubble Reactions | variant=*, align=* → the same prop | `Bubble, BubbleContent, BubbleReactions` | `@pp-techs/bb-ui/components/bubble` |
| Marker | variant=* → `variant` | `Marker, MarkerIcon, MarkerContent` | `@pp-techs/bb-ui/components/marker` |
| Attachment | orientation=*, size=*, state=* → the same prop | `Attachment and its parts` | `@pp-techs/bb-ui/components/attachment` |
| Message Scroller | — | `MessageScroller and its parts` | `@pp-techs/bb-ui/components/message-scroller` |
| Trace, Trace Line | status=* → `status` | `Trace, TraceLine` | `@pp-techs/bb-ui/components/trace` |
| Icon/* (305) | — | `<Name>Icon`, for example `Icon/user-plus` → `UserPlusIcon` | `@pp-techs/bb-ui/icons` |

## Missing
| Figma component | Decision | Note |
|---|---|---|
| Data Table | skip | A pattern of `table`, `input-group`, `button` and `empty`. Apps compose it; decide on a shared component after the trial in PP Cloud Console. |
| Data List Item | skip | The phone row of Data Table; same decision. |

## Readiness
| Signal | Value | Verdict |
|---|---|---|
| Colour tokens | 121 variables | ok |
| Type tokens | 9 text styles, 6 font-size variables | ok |
| Screens with auto-layout | 21 of 21 | ok |
| Screens built from components | 15 of 21, eleven of them on the page Examples, drawn from `apps/example`; the others are Foundations, Icons, three wireframes and the Dark Preview images | poor |
| Raw colours | 48 of 3894 (1.2%) | ok |
| Library tokens | 0 | ok |
| Broken bindings | 0 | ok |
| Broken library links | 0 | ok |
| Default layer names | 0 | ok |
| Extraction coverage | nothing omitted, screen depth 8 | ok |
| Value collisions without scope | many colour groups, for example `border`, `muted` and `accent` are one grey in Light; colour variables have scope ALL | weak |
