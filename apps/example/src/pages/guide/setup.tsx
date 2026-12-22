import { Button } from "@pp-techs/bb-ui/components/button";
import { C, GuidePage, P, Snippet, SnippetTabs, Step } from "../../components/guide";

export function SetupPage() {
  return (
    <GuidePage
      title="Setup"
      lead="After installing: load the theme, wrap the app in the providers the components expect, and render a first component."
    >
      <Step n={1} title="Run Tailwind on your CSS">
        <SnippetTabs
          group="Bundler"
          items={[
            {
              label: "Vite",
              title: "vite.config.ts",
              language: "ts",
              code: `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ["react", "react-dom"] },
});
`,
            },
            {
              label: "PostCSS",
              title: "postcss.config.mjs",
              language: "js",
              code: `export default {
  plugins: { "@tailwindcss/postcss": {} },
};
`,
            },
          ]}
        />
      </Step>

      <Step n={2} title="Load the theme, once">
        <P>
          In the app's main CSS file. It brings Tailwind, <C>tw-animate-css</C>, the design tokens
          (light and <C>.dark</C>), the fonts, and a rule that makes Tailwind see the classes the
          components use.
        </P>
        <Snippet
          title="src/index.css"
          language="css"
          code={`@import "@pp-techs/bb-ui/globals.css";\n`}
        />
        <P>
          If the app keeps class names in files outside its source folder, add an <C>@source</C> for
          them.
        </P>
        <P>
          Optional: put <C>data-density="compact"</C> or <C>"large"</C> on <C>{"<html>"}</C> to make
          the whole kit denser or roomier (Theming and rules has the details).
        </P>
      </Step>

      <Step n={3} title="Add the providers at the root">
        <Snippet
          title="src/main.tsx"
          language="tsx"
          code={`import { ThemeProvider } from "next-themes";
import { Toaster } from "@pp-techs/bb-ui/components/sonner";
import { TooltipProvider } from "@pp-techs/bb-ui/components/tooltip";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <TooltipProvider>
      <App />
      <Toaster />
    </TooltipProvider>
  </ThemeProvider>,
);
`}
        />
        <P>
          Dark mode is the <C>.dark</C> class on <C>{"<html>"}</C>; <C>next-themes</C> sets it from
          the person's choice or the system. <C>TooltipProvider</C> sets the shared tooltip delay
          and <C>Toaster</C> renders <C>toast(...)</C> from <C>sonner</C>. Both are optional. Add{" "}
          <C>UiLabelsProvider</C> if the app is translated.
        </P>
      </Step>

      <Step n={4} title="Use a component">
        <P>
          Import each component from its own path. There is no barrel file, so unused components
          cost nothing.
        </P>
        <Snippet
          title="src/save.tsx"
          language="tsx"
          code={`import { Button } from "@pp-techs/bb-ui/components/button";

export function Save() {
  return <Button>Save</Button>;
}
`}
        />
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
          <Button>Save</Button>
          <span className="text-sm text-muted-foreground">
            This is what you should see. Toggle dark mode with the button at the top right.
          </span>
        </div>
        <P>
          Helpers: <C>@pp-techs/bb-ui/lib/utils</C> (<C>cn</C>), <C>lib/clipboard</C> and{" "}
          <C>hooks/use-mobile</C>.
        </P>
      </Step>

      <Step n={5} title="Check it works">
        <P>
          Render a <C>Button</C>, a <C>Dialog</C> and a <C>Select</C>, then toggle dark mode. If a
          component shows no style, the CSS import is missing or Tailwind is not processing that
          file.
        </P>
      </Step>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">Other setups</h3>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>
            <strong className="font-medium text-foreground">Next.js and server components.</strong>{" "}
            The built files drop the <C>"use client"</C> directive. Import the components from a
            file that starts with it. The tested setup is a client-rendered Vite app.
          </li>
          <li>
            <strong className="font-medium text-foreground">Electron and Capacitor.</strong> The
            renderer is a Vite app, so the kit is bundled into it. Allow{" "}
            <C>font-src 'self' data:</C> in the Content Security Policy.
          </li>
          <li>
            <strong className="font-medium text-foreground">Monorepo.</strong> Install once in the
            app that renders UI; libraries that only use the kit's types or <C>cn</C> can list it as
            a <C>peerDependency</C>.
          </li>
          <li>
            <strong className="font-medium text-foreground">Tests.</strong> Components render in
            jsdom or happy-dom. Base UI portals render into <C>document.body</C>, so query with{" "}
            <C>screen</C>.
          </li>
        </ul>
      </section>
    </GuidePage>
  );
}
