import { C, GuidePage, GuideTable, P, Snippet } from "../../components/guide";

const tokens: [string, string][] = [
  ["background / foreground", "The page and its text."],
  ["card, popover", "Raised surfaces; popover also backs dialogs, menus and sheets."],
  ["primary", "The main action and focus accents."],
  ["secondary", "Quiet filled controls and chat bubbles."],
  ["muted, muted-foreground", "Subtle surfaces and secondary text."],
  ["accent", "Hover and selected rows in menus and lists."],
  ["destructive", "Dangerous actions and errors."],
  ["border, input, ring", "Hairlines, the fill of a field, the focus border."],
  ["success, warning, info", "Statuses as text and icons; *-subtle is the fill behind them."],
  ["chart-1 … chart-5", "Data colours."],
  ["sidebar, sidebar-*", "The sidebar's own surface, text, accent, border and ring."],
];

export function ThemingPage() {
  return (
    <GuidePage
      title="Theming and rules"
      lead="All colour, shape and type decisions are CSS variables in globals.css. Components read them through Tailwind (bg-background, text-muted-foreground, rounded-md), so changing a variable restyles every component."
    >
      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">Tokens</h3>
        <P>
          One theme ships, with a light and a <C>.dark</C> variant: a barely cool grey with a blue
          primary. The Figma file "BB UI" is its source, with the same names.
        </P>
        <GuideTable
          head={["Token", "Used for"]}
          rows={tokens.map(([name, use]) => [<C key={name}>{name}</C>, use])}
        />
        <div className="flex flex-wrap gap-2">
          {["background", "card", "primary", "secondary", "muted", "accent", "destructive"].map(
            (name) => (
              <span
                key={name}
                className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
              >
                <span
                  className="size-3 rounded-full border"
                  style={{ background: `var(--${name})` }}
                />
                {name}
              </span>
            ),
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">Make your own theme</h3>
        <P>Override the variables after the import. Anything you leave out keeps the default.</P>
        <Snippet
          title="src/index.css"
          language="css"
          code={`@import "@pp-techs/bb-ui/globals.css";

:root {
  --primary: oklch(0.55 0.2 150);
  --primary-foreground: oklch(0.985 0 0);
  --ring: oklch(0.55 0.2 150);
  --radius: 0.75rem;
}

.dark {
  --primary: oklch(0.7 0.17 150);
  --ring: oklch(0.7 0.17 150);
}
`}
        />
        <GuideTable
          head={["Variable", "Controls"]}
          rows={[
            [
              <C key="r">--radius</C>,
              "The corner of a button (0.5rem). The others are multiples of it; 0 is square.",
            ],
            [<C key="f">--app-font-sans</C>, "The interface font (Geist Variable)."],
            [<C key="m">--app-font-mono</C>, "Code (Geist Mono Variable)."],
            [
              <C key="p">--app-font-response</C>,
              "Long reading text such as replies (Source Serif 4).",
            ],
            [<C key="s">--font-scale</C>, "Multiplies every Tailwind text size."],
            [<C key="t">--transcript-width</C>, "Width of a conversation (max-w-transcript)."],
          ]}
        />
        <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>
            Change <C>primary</C> and <C>ring</C> together; hover, link and accent follow.
          </li>
          <li>Keep text on a surface at 4.5:1 contrast, in both modes.</li>
          <li>
            Do not edit the package's CSS or components in an app; change the default upstream.
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">Density</h3>
        <P>
          Four presets, picked with <C>data-density</C> on <C>{"<html>"}</C> (try the rows button in
          the header, or compare them on the Overview page). They scale every spacing utility (
          <C>h-9</C>, <C>px-3</C>, <C>gap-2</C>, <C>size-4</C>) and every text size, so the whole
          kit gets denser or roomier at once. The person's text size (<C>--font-scale</C>) still
          applies on top.
        </P>
        <GuideTable
          head={["data-density", "Spacing", "Text", "A default button"]}
          rows={[
            [<C key="n">dense</C>, "1×", "12px instead of 14px", "32px high, 12px text"],
            [<C key="c">compact</C>, "0.875×", "0.9375×", "28px high, 13px text"],
            [<C key="d">default (or none)</C>, "1×", "1×", "32px high, 14px text"],
            [<C key="l">large</C>, "1.125×", "1.0625×", "36px high, 15px text"],
          ]}
        />
        <Snippet
          title="Pick a preset"
          language="ts"
          code={`document.documentElement.dataset.density = "compact"; // "dense" | "default" | "large"`}
        />
        <P>
          Set it on any element to change only that region, for example a dense table. Menus,
          popovers and dialogs render at the end of <C>{"<body>"}</C>, so they follow the density on{" "}
          <C>{"<html>"}</C>, not the region's.
        </P>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="font-heading text-base font-medium">Rules for screens</h3>
        <GuideTable
          head={["Do", "Don't"]}
          rows={[
            [
              "Theme tokens: bg-card, text-muted-foreground",
              "Hex or palette colours: text-gray-500",
            ],
            ["One filled default button per view", "Several competing primary buttons"],
            ['Close buttons are variant="ghost", no bg-* class', "A background class on a button"],
            ['Verbs on buttons: "Delete project"', '"OK" and "Yes"'],
            ["Field with a visible label", "A placeholder used as the label"],
            ["Empty with the action that fixes it", "A blank area"],
            ["A page or sheet for a flow inside a dialog", "Stacked dialogs"],
          ]}
        />
        <P>
          The full rules, with reasons, are in docs/ui-guidelines.md in the repository; the agent
          skill carries them too.
        </P>
      </section>
    </GuidePage>
  );
}
