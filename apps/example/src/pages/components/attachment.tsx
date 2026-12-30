import {
  AlertCircleIcon,
  Download01Icon,
  FileTextIcon,
  Image01Icon,
  XIcon,
} from "@pp-techs/bb-ui/icons";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@pp-techs/bb-ui/components/attachment";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";

import { DemoSection } from "../../components/demo-section";

export function AttachmentPage() {
  return (
    <>
      <DemoSection
        title="Attachment"
        description="A file chip for a message or a composer, with five states."
        className="flex-col items-start"
      >
        <Attachment>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
            <AttachmentDescription>2.4 MB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Download">
              <Download01Icon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment state="uploading">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>design-assets.zip</AttachmentTitle>
            <AttachmentDescription>Uploading, 64%</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Cancel upload">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
        <Attachment state="processing" size="sm">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>meeting-notes.docx</AttachmentTitle>
            <AttachmentDescription>Reading the file</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="error">
          <AttachmentMedia>
            <AlertCircleIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>broken.png</AttachmentTitle>
            <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="idle" size="xs">
          <AttachmentMedia>
            <Image01Icon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Drop a file</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      </DemoSection>
      <DemoSection
        title="Attachment group"
        description="A row of vertical attachments that scrolls sideways and snaps."
        className="max-w-md"
      >
        <AttachmentGroup className="w-full">
          {["cover.png", "chart.png", "logo.svg", "photo.jpg", "icon.png"].map((name) => (
            <Attachment key={name} orientation="vertical" size="sm">
              <AttachmentMedia>
                <Image01Icon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{name}</AttachmentTitle>
              </AttachmentContent>
            </Attachment>
          ))}
        </AttachmentGroup>
      </DemoSection>
    </>
  );
}
