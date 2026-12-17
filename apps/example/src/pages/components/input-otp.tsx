import { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@pp-techs/bb-ui/components/input-otp";

import { DemoSection } from "../../components/demo-section";

export function InputOtpPage() {
  const [value, setValue] = useState("");
  return (
    <>
      <DemoSection
        title="Input OTP"
        description="A one-time code field split into slots, with a separator between groups."
        className="flex-col items-start"
      >
        <InputOTP maxLength={6} value={value} onChange={setValue}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <p className="text-sm text-muted-foreground">
          {value === "" ? "Enter your one-time password." : `You entered: ${value}`}
        </p>
      </DemoSection>
      <DemoSection
        title="States"
        description="A single group, an invalid code and a disabled field."
        className="flex-col items-start gap-6"
      >
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
        <InputOTP maxLength={4} defaultValue="12" aria-invalid>
          <InputOTPGroup>
            <InputOTPSlot index={0} aria-invalid />
            <InputOTPSlot index={1} aria-invalid />
            <InputOTPSlot index={2} aria-invalid />
            <InputOTPSlot index={3} aria-invalid />
          </InputOTPGroup>
        </InputOTP>
        <InputOTP maxLength={4} defaultValue="1234" disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </DemoSection>
    </>
  );
}
