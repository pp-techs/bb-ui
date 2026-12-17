import { C, GuidePage, GuideTable, P, Snippet, SnippetTabs, Step } from "../../components/guide";

export function InstallationPage() {
  return (
    <GuidePage
      title="Installation"
      lead="@pp-techs/bb-ui is published to GitHub Packages. The package is public, but GitHub still asks for a token to install it. Needs React 19, Tailwind CSS 4 and a bundler that handles CSS imports (Vite is the tested one)."
    >
      <Step n={1} title="Tell your package manager where @pp-techs lives">
        <P>
          Commit this in the app, so every teammate and CI job resolves the scope to GitHub, not
          npmjs.com. Without it you get a <C>404</C>.
        </P>
        <SnippetTabs
          group="Package manager"
          items={[
            {
              label: "pnpm / npm / Yarn 1 / vp",
              title: ".npmrc",
              language: "ini",
              code: "@pp-techs:registry=https://npm.pkg.github.com\n",
            },
            {
              label: "Yarn 2+",
              title: ".yarnrc.yml",
              language: "yaml",
              code: `npmScopes:
  pp-techs:
    npmRegistryServer: "https://npm.pkg.github.com"
    npmAuthToken: "\${GITHUB_TOKEN}"
`,
            },
            {
              label: "Bun",
              title: "bunfig.toml",
              language: "toml",
              code: `[install.scopes]
"@pp-techs" = { token = "$GITHUB_TOKEN", url = "https://npm.pkg.github.com/" }
`,
            },
          ]}
        />
      </Step>

      <Step n={2} title="Give it a token (once per machine)">
        <P>
          Use a personal access token with <C>read:packages</C>, or the one the GitHub CLI already
          has. Put it in your own <C>~/.npmrc</C>, never in a file that is committed. pnpm does not
          expand <C>{"${VARIABLES}"}</C> on this line, so write the value.
        </P>
        <SnippetTabs
          group="Token"
          items={[
            {
              label: "GitHub CLI",
              title: "terminal",
              language: "bash",
              code: `gh auth refresh -s read:packages
echo "//npm.pkg.github.com/:_authToken=$(gh auth token)" >> ~/.npmrc
`,
            },
            {
              label: "Personal access token",
              title: "~/.npmrc",
              language: "ini",
              code: "//npm.pkg.github.com/:_authToken=ghp_your_token_here\n",
            },
            {
              label: "Environment variable",
              title: "terminal",
              language: "bash",
              code: `# Yarn 2+ and Bun read this variable (see step 1)
export GITHUB_TOKEN=$(gh auth token)
`,
            },
          ]}
        />
      </Step>

      <Step n={3} title="Install the package">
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
          DOM are peer dependencies. Icons come from <C>lucide-react</C>, which the kit depends on;
          install it yourself too if your own code imports icons.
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

      <Step n={4} title="Install in CI">
        <P>
          The job needs the <C>packages: read</C> permission and a token the package manager can
          read. Write the token to a user config file outside the checkout, so a later step cannot
          commit it.
        </P>
        <Snippet
          title=".github/workflows/ci.yml"
          language="yaml"
          code={`permissions:
  contents: read
  packages: read

steps:
  - uses: actions/checkout@v6
  - name: Allow reading @pp-techs packages
    env:
      NPM_TOKEN: \${{ github.token }}
    run: |
      file="$RUNNER_TEMP/pp-techs.npmrc"
      echo "//npm.pkg.github.com/:_authToken=$NPM_TOKEN" > "$file"
      echo "NPM_CONFIG_USERCONFIG=$file" >> "$GITHUB_ENV"
  - run: pnpm install --frozen-lockfile
`}
        />
      </Step>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">If the install fails</h3>
        <GuideTable
          head={["Symptom", "Cause and fix"]}
          rows={[
            [<C key="a">401 Unauthorized</C>, "No token for npm.pkg.github.com. Redo step 2."],
            [
              <C key="b">404</C>,
              "The @pp-techs registry line from step 1 is missing, so the manager asks npmjs.com.",
            ],
            ["Version is too new", "A minimumReleaseAge guard. Add the exclude shown in step 3."],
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
