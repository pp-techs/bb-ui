import { C, GuidePage, GuideTable, P, Snippet, SnippetTabs, Step } from "../../components/guide";

export function InstallationPage() {
  return (
    <GuidePage
      title="Installation"
      lead="@pp-techs/bb-ui is public on npm, so it installs without a token. Needs React 19, Tailwind CSS 4 and a bundler that handles CSS imports (Vite is the tested one)."
    >
      <Step n={1} title="Install the package">
        <SnippetTabs
          group="Install"
          items={[
            {
              label: "pnpm",
              title: "terminal",
              language: "bash",
              code: "pnpm add @pp-techs/bb-ui\npnpm add -D tailwindcss @tailwindcss/vite\n",
            },
            {
              label: "npm",
              title: "terminal",
              language: "bash",
              code: "npm install @pp-techs/bb-ui\nnpm install -D tailwindcss @tailwindcss/vite\n",
            },
            {
              label: "Yarn",
              title: "terminal",
              language: "bash",
              code: "yarn add @pp-techs/bb-ui\nyarn add -D tailwindcss @tailwindcss/vite\n",
            },
            {
              label: "Bun",
              title: "terminal",
              language: "bash",
              code: "bun add @pp-techs/bb-ui\nbun add -d tailwindcss @tailwindcss/vite\n",
            },
            {
              label: "Vite+ (vp)",
              title: "terminal",
              language: "bash",
              code: "vp add @pp-techs/bb-ui\nvp add -D tailwindcss @tailwindcss/vite\n",
            },
          ]}
        />
        <P>
          Skip <C>tailwindcss</C> and <C>@tailwindcss/vite</C> if the app has them. React and React
          DOM are peer dependencies. Icons come with the kit, from <C>@pp-techs/bb-ui/icons</C>.
        </P>
        <P>
          Pin a real range such as <C>^0.2.1</C>, not <C>latest</C>. If your pnpm has a release-age
          guard, exempt the scope so a fresh release installs:
        </P>
        <Snippet
          title="pnpm-workspace.yaml"
          language="yaml"
          code={`minimumReleaseAgeExclude:\n  - "@pp-techs/*"\n`}
        />
      </Step>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">If the install fails</h3>
        <GuideTable
          head={["Symptom", "Cause and fix"]}
          rows={[
            [
              <C key="a">401 / 404</C>,
              "An old @pp-techs:registry line for npm.pkg.github.com in the app's .npmrc or in ~/.npmrc. Remove it.",
            ],
            ["Version is too new", "A minimumReleaseAge guard. Add the exclude shown in step 1."],
            [
              "Invalid hook call",
              'Two copies of React. Dedupe with resolve.dedupe: ["react", "react-dom"] in Vite.',
            ],
          ]}
        />
      </section>
    </GuidePage>
  );
}
