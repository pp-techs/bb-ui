import type { ReactNode } from "react";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@pp-techs/bb-ui/components/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pp-techs/bb-ui/components/tabs";

export type Snippet = {
  /** Tab label. */
  label: string;
  /** Shown in the code block header, usually a file name or "terminal". */
  title: string;
  language: string;
  code: string;
};

/** One code block with a title, a language badge and a copy button. */
export function Snippet({ title, language, code }: Omit<Snippet, "label">) {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>{title}</CodeBlockTitle>
        <Badge variant="outline">{language}</Badge>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{code}</CodeBlockContent>
    </CodeBlock>
  );
}

/** The same step written for several tools: one tab each. */
export function SnippetTabs({ items, group }: { items: Snippet[]; group: string }) {
  return (
    <Tabs defaultValue={items[0].label} aria-label={group}>
      <TabsList variant="line">
        {items.map((item) => (
          <TabsTrigger key={item.label} value={item.label}>
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map((item) => (
        <TabsContent key={item.label} value={item.label}>
          <Snippet title={item.title} language={item.language} code={item.code} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

/** A numbered step with a heading and its explanation and code below. */
export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 gap-4">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
        {n}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h3 className="font-heading text-base font-medium">{title}</h3>
        {children}
      </div>
    </section>
  );
}

/** Body text of a guide page. */
export function P({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>;
}

/** Inline code in a guide paragraph. */
export function C({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}

/** A guide page: title, lead and the steps or sections below. */
export function GuidePage({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h2 className="font-heading text-2xl font-medium">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{lead}</p>
      </header>
      {children}
    </article>
  );
}

/** A small table for symptoms, tokens and the like. */
export function GuideTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-2xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} className="px-4 py-2.5 font-medium">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t align-top">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
