import { useState } from "react";
import { CheckIcon, CopyIcon, Search01Icon } from "@pp-techs/bb-ui/icons";
import { Kbd } from "@pp-techs/bb-ui/components/kbd";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@pp-techs/bb-ui/components/input-group";

import { DemoSection } from "../../components/demo-section";

export function InputGroupPage() {
  const [copied, setCopied] = useState(false);
  return (
    <DemoSection
      title="Input group"
      description="An input with icons, text, buttons or shortcuts attached on any side."
      className="max-w-md flex-col items-stretch"
    >
      <InputGroup>
        <InputGroupInput placeholder="Search" aria-label="Search" />
        <InputGroupAddon>
          <Search01Icon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" aria-label="Website" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="sk-demo-1234" aria-label="API key" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Copy"
            onClick={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Write a comment" aria-label="Comment" rows={3} />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 280</InputGroupText>
          <InputGroupButton variant="default" size="sm" className="ml-auto">
            Post
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </DemoSection>
  );
}
