import { createIcon } from "./create-icon";
import { clipboardBlank, rotateDevice } from "./custom";

export type { IconComponent, IconProps } from "./create-icon";

// Every free Hugeicon under its own name, and what the set lacks (`custom.ts`). An icon of ours never
// takes a name of the set: it would hide that icon.
export * from "./hugeicons.generated";
export const ClipboardBlankIcon = /* @__PURE__ */ createIcon("clipboard-blank", clipboardBlank);
export const RotateDeviceIcon = /* @__PURE__ */ createIcon("rotate-device", rotateDevice);
