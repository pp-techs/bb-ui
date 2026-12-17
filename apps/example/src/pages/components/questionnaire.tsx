import { useState } from "react";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@pp-techs/bb-ui/components/questionnaire";

import { DemoSection } from "../../components/demo-section";

export function QuestionnairePage() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <DemoSection
      title="Questionnaire"
      description="A one-question-at-a-time form with single choice, multiple choice and text answers; letters pick a choice."
      className="items-start"
    >
      <div className="w-full max-w-lg">
        <Questionnaire
          shortcuts="letters"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSubmitted(
              JSON.stringify({
                plan: data.get("plan"),
                features: data.getAll("features"),
                notes: data.get("notes"),
              }),
            );
          }}
        >
          <QuestionnaireProgress />
          <QuestionnaireItem name="plan" required>
            <QuestionnaireTitle>Which plan do you want?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="free">
                Free
                <QuestionnaireChoiceDescription>
                  For personal projects.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="team">
                Team
                <QuestionnaireChoiceDescription>Shared workspaces.</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>Pick a plan to continue.</QuestionnaireError>
          </QuestionnaireItem>
          <QuestionnaireItem name="features" multiple>
            <QuestionnaireTitle>Which features matter to you?</QuestionnaireTitle>
            <QuestionnaireDescription>Choose as many as you like.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="chat">Chat</QuestionnaireChoice>
              <QuestionnaireChoice value="files">Files</QuestionnaireChoice>
              <QuestionnaireChoice value="agents">Agents</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="notes">
            <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
            <QuestionnaireInput placeholder="Optional notes" />
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>
        {submitted && (
          <pre className="mt-4 overflow-x-auto rounded-2xl bg-muted p-3 text-xs text-muted-foreground">
            {submitted}
          </pre>
        )}
      </div>
    </DemoSection>
  );
}
