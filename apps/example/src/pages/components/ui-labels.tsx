import { useMemo } from "react";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
} from "@pp-techs/bb-ui/components/code-block";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@pp-techs/bb-ui/components/dialog";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";
import {
  UiLabelsProvider,
  defaultUiLabels,
  useUiLabels,
} from "@pp-techs/bb-ui/components/ui-labels";

import { DemoSection } from "../../components/demo-section";

function CurrentLabels() {
  const labels = useUiLabels();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Spinner />
      <span className="text-sm text-muted-foreground">Spinner reads: "{labels.loading}"</span>
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>Open a dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Close button label</DialogTitle>
            <DialogDescription>
              The corner button's hidden text is "{labels.close}".
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <CodeBlock className="max-w-xs">
        <CodeBlockActions>
          <CodeBlockCopyButton value="hello" />
        </CodeBlockActions>
        <CodeBlockContent>hello</CodeBlockContent>
      </CodeBlock>
    </div>
  );
}

export function UiLabelsPage() {
  const custom = useMemo(
    () => ({
      ...defaultUiLabels,
      close: "Dismiss",
      loading: "Working on it",
      copy: "Copy to clipboard",
      copied: "Copied to clipboard",
    }),
    [],
  );
  return (
    <>
      <DemoSection
        title="Ui labels, default texts"
        description="The default English texts that components read for screen readers and tooltips."
        className="flex-col items-start"
      >
        <CurrentLabels />
      </DemoSection>
      <DemoSection
        title="Ui labels, replaced"
        description="`UiLabelsProvider` swaps every hidden text below it; useful for translating an app."
        className="flex-col items-start"
      >
        <UiLabelsProvider labels={custom}>
          <CurrentLabels />
        </UiLabelsProvider>
      </DemoSection>
    </>
  );
}
