import { FileCodeIcon } from "@pp-techs/bb-ui/icons";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@pp-techs/bb-ui/components/code-block";

import { DemoSection } from "../../components/demo-section";

const command = "pnpm add @pp-techs/bb-ui";

export function CodeBlockPage() {
  return (
    <>
      <DemoSection
        title="Code block"
        description="Monospace text in a framed box; the copy button appears on hover or focus."
        className="flex-col items-stretch"
      >
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={command} />
          </CodeBlockActions>
          <CodeBlockContent>{command}</CodeBlockContent>
        </CodeBlock>
      </DemoSection>
      <DemoSection
        title="Code block with a header, line numbers and a diff"
        description="Lines can be highlighted, added or removed; a destructive block suits error output."
        className="flex-col items-stretch"
      >
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCodeIcon />
              greet.ts
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton
                value={"export const greet = (name: string) => `Hello, ${name}!`;"}
              />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            <CodeBlockLine>{"export function greet(name: string) {"}</CodeBlockLine>
            <CodeBlockLine variant="removed">{'  return "Hello, " + name;'}</CodeBlockLine>
            <CodeBlockLine variant="added">{"  return `Hello, ${name}!`;"}</CodeBlockLine>
            <CodeBlockLine variant="highlighted">{"}"}</CodeBlockLine>
          </CodeBlockContent>
          <CodeBlockFooter>Edited just now</CodeBlockFooter>
        </CodeBlock>
        <CodeBlock variant="destructive" size="sm">
          <CodeBlockContent wrap>
            {"TypeError: Cannot read properties of undefined (reading 'map')"}
          </CodeBlockContent>
        </CodeBlock>
      </DemoSection>
    </>
  );
}
