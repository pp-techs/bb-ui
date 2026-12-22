import { C, GuidePage, GuideTable, P, Snippet, SnippetTabs, Step } from "../../components/guide";

export function SkillPage() {
  return (
    <GuidePage
      title="Agent skill"
      lead="The bb-ui skill teaches a coding agent (Claude Code, Codex, Cursor and others) how to install the kit, theme it and build screens with it, so generated UI follows the same rules as hand-written UI. It lives in this repository at skills/bb-ui and loads on demand."
    >
      <Step n={1} title="Install it">
        <P>
          The quickest way is the <C>skills</C> CLI. It finds the skill in the GitHub repository and
          links it into the folders your agents read.
        </P>
        <SnippetTabs
          group="Install"
          items={[
            {
              label: "This project",
              title: "terminal",
              language: "bash",
              code: "npx skills add pp-techs/bb-ui --skill bb-ui\n",
            },
            {
              label: "All your projects",
              title: "terminal",
              language: "bash",
              code: "npx skills add pp-techs/bb-ui --skill bb-ui --global\n",
            },
            {
              label: "One agent",
              title: "terminal",
              language: "bash",
              code: `# claude-code, codex, cursor, github-copilot, gemini-cli, opencode, windsurf, ...
npx skills add pp-techs/bb-ui --skill bb-ui --agent claude-code
`,
            },
            {
              label: "Every agent, no prompts",
              title: "terminal",
              language: "bash",
              code: "npx skills add pp-techs/bb-ui --skill bb-ui --agent '*' --yes\n",
            },
          ]}
        />
        <P>
          Without <C>--agent</C> the CLI asks which of the agents it detected to use. Project
          installs are written to <C>skills-lock.json</C>: commit it, and a teammate restores the
          same skill with <C>npx skills install</C>.
        </P>
      </Step>

      <Step n={2} title="Or copy it by hand">
        <P>
          The skill is a folder: <C>SKILL.md</C> plus <C>references/</C>. Any agent that reads skill
          folders can use a plain copy.
        </P>
        <SnippetTabs
          group="Manual"
          items={[
            {
              label: "Claude Code, project",
              title: "terminal",
              language: "bash",
              code: "npx degit pp-techs/bb-ui/skills/bb-ui .claude/skills/bb-ui\n",
            },
            {
              label: "Claude Code, all projects",
              title: "terminal",
              language: "bash",
              code: "npx degit pp-techs/bb-ui/skills/bb-ui ~/.claude/skills/bb-ui\n",
            },
            {
              label: "git clone",
              title: "terminal",
              language: "bash",
              code: `git clone --depth 1 https://github.com/pp-techs/bb-ui /tmp/bb-ui
mkdir -p .claude/skills
cp -R /tmp/bb-ui/skills/bb-ui .claude/skills/bb-ui
`,
            },
          ]}
        />
        <P>
          For another agent, copy the same folder into the skills directory that agent documents.
          Restart the agent session afterwards so it picks the skill up.
        </P>
      </Step>

      <Step n={3} title="Use it">
        <P>
          The agent loads the skill when the task matches its description, for example when your
          repository depends on <C>@pp-techs/bb-ui</C> or you say "use our shadcn components". In
          Claude Code you can also call it directly.
        </P>
        <Snippet
          title="prompts"
          language="text"
          code={`/bb-ui add the PP UI kit to this Vite app
/bb-ui build a settings screen with a confirm dialog
Review this component for bb-ui conventions
`}
        />
        <GuideTable
          head={["The skill covers", "Where"]}
          rows={[
            ["Integrating the kit into an app, step by step", <C key="a">SKILL.md</C>],
            [
              "Which component to use for a job, and its variants",
              <C key="b">references/components.md</C>,
            ],
            [
              "Exact part names of every component (nothing outside this list exists)",
              <C key="c">references/exports.md</C>,
            ],
            [
              "Colours, radius, fonts, density, dark mode, custom themes",
              <C key="d">references/theming.md</C>,
            ],
            [
              "Vite, Electron, better-modal, tests, CI and install errors",
              <C key="e">references/integration-recipes.md</C>,
            ],
          ]}
        />
      </Step>

      <Step n={4} title="Keep it current">
        <P>
          The skill is versioned with the repository, so update it when you upgrade the package.
        </P>
        <Snippet
          title="terminal"
          language="bash"
          code={`npx skills update           # pull the latest bb-ui skill
npx skills list             # what is installed
npx skills remove bb-ui     # take it out
`}
        />
      </Step>
    </GuidePage>
  );
}
