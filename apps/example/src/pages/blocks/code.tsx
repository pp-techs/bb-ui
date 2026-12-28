import { FileCodeIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@pp-techs/bb-ui/components/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

import { DemoSection } from "../../components/demo-section";
import { codeFiles } from "../../data/code";

export function CodePage() {
  return (
    <DemoSection
      title="Code with a copy button"
      description="A set of files in tabs; each has a header, numbered lines, a footer and a button that copies the whole file."
      className="flex-col items-stretch"
    >
      <Tabs defaultValue={codeFiles[0].name}>
        <TabsList variant="line">
          {codeFiles.map((file) => (
            <TabsTrigger key={file.name} value={file.name}>
              {file.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {codeFiles.map((file) => (
          <TabsContent key={file.name} value={file.name}>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>
                  <FileCodeIcon />
                  {file.name}
                </CodeBlockTitle>
                <Badge variant="outline">{file.language}</Badge>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={file.code} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent lineNumbers>{file.code}</CodeBlockContent>
              <CodeBlockFooter>{file.code.trimEnd().split("\n").length} lines</CodeBlockFooter>
            </CodeBlock>
          </TabsContent>
        ))}
      </Tabs>
    </DemoSection>
  );
}
