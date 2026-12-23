import type { MetaFunction } from "react-router";
import { CodeBlock } from "~/components/ds/CodeBlock";
import { RuleList } from "~/components/ds/RuleRow";
import { PageIntro } from "~/components/ds/PageIntro";
import { SpecimenSection } from "~/components/ds/SpecimenSection";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Heading, Body, Label, Code, Prose } from "~/components/ui/typography";

export const handle = { title: "Typography" };

export const meta: MetaFunction = () => [
  { title: "Typography | Style Guide | Starter Kit" },
  { name: "robots", content: "noindex" },
];

const families = [
  {
    name: "Geist",
    role: "Display / headings",
    cls: "font-display",
    sample: "The system scales with the brand.",
    note: "Variable. Set via --brand-font-display in app/brand/fonts.css.",
  },
  {
    name: "Source Sans 3",
    role: "Body / UI",
    cls: "font-sans",
    sample: "Body copy, buttons, labels, and everything interactive.",
    note: "Variable. The default face — --brand-font-sans.",
  },
  {
    name: "JetBrains Mono",
    role: "Code / meta",
    cls: "font-mono",
    sample: "npm run typecheck && npm run build",
    note: "Variable. --brand-font-mono; font-inconsolata aliases it for ported DS code.",
  },
];

const headingSizes = [
  { size: "4xl", cls: "text-7xl", use: "Oversized display moments (error status, splash)" },
  { size: "3xl", cls: "text-6xl", use: "Largest marketing headline" },
  { size: "2xl", cls: "text-5xl", use: "Page H1 / hero headline" },
  { size: "xl", cls: "text-4xl", use: "Section title (H2 in blocks)" },
  { size: "lg", cls: "text-3xl", use: "Default Heading size" },
  { size: "md", cls: "text-2xl", use: "Sub-section title (H3)" },
  { size: "sm", cls: "text-xl", use: "Card / feature title (H4)" },
] as const;

/* The case map, rendered by the real components: "Renders" is their output. */
const caseRows = [
  { role: "Eyebrow, section label", fn: "upper", typed: "section label", renders: <Label>section label</Label> },
  {
    role: "Status badge",
    fn: "upper",
    typed: "sold",
    renders: (
      <Badge variant="secondary" textCase="upper">
        sold
      </Badge>
    ),
  },
  {
    role: "Category, tag, nav",
    fn: "labelCase",
    typed: "MARKET UPDATES",
    renders: <Badge variant="secondary">MARKET UPDATES</Badge>,
  },
  {
    role: "Heading, title",
    fn: "firstUp",
    typed: "our story with NWMLS",
    renders: (
      <Heading as="p" size="sm">
        our story with NWMLS
      </Heading>
    ),
  },
  {
    role: "Button",
    fn: "sentenceCase",
    typed: "Read The FAQ",
    renders: (
      <Button size="sm" variant="outline">
        Read The FAQ
      </Button>
    ),
  },
  {
    role: "Prose, body copy",
    fn: "none",
    typed: "Left exactly as Written.",
    renders: <Body size="sm">Left exactly as Written.</Body>,
  },
];

const rawSteps = [
  { cls: "text-2xs", size: "0.625rem", use: "Style-guide meta only — below the production floor" },
  { cls: "text-xs", size: "0.75rem", use: "Captions, badges, table meta" },
  { cls: "text-sm", size: "0.875rem", use: "UI text, buttons, secondary copy" },
  { cls: "text-base", size: "1rem", use: "Body copy" },
  { cls: "text-lg", size: "1.125rem", use: "Lead paragraphs, reading scale" },
  { cls: "text-xl", size: "1.25rem", use: "Small headings, lead on wide screens" },
  { cls: "text-2xl", size: "1.5rem", use: "Heading md" },
  { cls: "text-3xl", size: "1.875rem", use: "Heading lg" },
  { cls: "text-4xl", size: "2.25rem", use: "Heading xl" },
];

export default function FoundationsTypography() {
  return (
    <div className="px-4 sm:px-8 py-10 space-y-14">
      <PageIntro
        title="Typography"
        blurb={
          <>
            Three families, one job each. Routes and blocks consume type through the components in{" "}
            <code className="font-inconsolata text-primary">~/components/ui/typography</code> — Heading,
            Body, Label, Code, and Prose — never raw heading tags. <code className="font-inconsolata text-primary">as</code>{" "}
            sets semantics, <code className="font-inconsolata text-primary">size</code> sets the visual step, and weight is
            a <code className="font-inconsolata text-primary">variant</code>, never a prop. Faces are the swap surface:
            change <code className="font-inconsolata text-primary">app/brand/fonts.css</code> and the whole ladder
            re-typefaces.
          </>
        }
      />

      {/* Families */}
      <SpecimenSection title="Families">
        <div className="grid grid-cols-1 gap-4">
          {families.map(({ name, role, cls, sample, note }) => (
            <div key={name} className="rounded-xl border border-neutral-200 p-5">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider font-inconsolata">
                  {role} — <span className="text-primary">{cls}</span>
                </p>
                <p className="text-xs text-neutral-500 font-inconsolata hidden sm:block">{name}</p>
              </div>
              <p className={`${cls} text-2xl text-neutral-800`}>{sample}</p>
              <p className="text-xs text-neutral-500 mt-3">{note}</p>
            </div>
          ))}
        </div>
      </SpecimenSection>

      {/* Heading scale */}
      <SpecimenSection title="Heading">
        <p className="text-xs text-neutral-500 max-w-2xl">
          Seven visual steps, decoupled from the semantic tag. Pick the tag with{" "}
          <code className="font-inconsolata text-primary">as</code> for document order, the step with{" "}
          <code className="font-inconsolata text-primary">size</code>. The{" "}
          <code className="font-inconsolata text-primary">display</code> variant is the marketing treatment —
          tighter tracking. Every heading balances its lines (see Wrap and case).
        </p>
        <div className="rounded-xl border border-neutral-200 px-5 divide-y divide-neutral-200">
          {headingSizes.map(({ size, cls, use }) => (
            <div key={size} className="py-4">
              <Heading as="p" size={size}>Heading {size}</Heading>
              <Body size="sm" variant="muted" className="mt-1">
                size="{size}" — {cls} · {use}
              </Body>
            </div>
          ))}
        </div>
        <CodeBlock
          code={`import { Heading, Body } from "~/components/ui/typography";

<Heading as="h1" size="2xl" variant="display">Page headline</Heading>
<Body size="lg" variant="lead" className="mt-4">One supporting sentence.</Body>
<Heading as="h2" size="xl" variant="display">Section title</Heading>`}
        />
      </SpecimenSection>

      {/* Body ladder */}
      <SpecimenSection title="Body & Meta">
        <div className="rounded-xl border border-neutral-200 px-5 divide-y divide-neutral-200">
          <div className="py-4">
            <Label as="p" size="md">Section Label</Label>
            <Body size="sm" variant="muted" className="mt-1">
              Label — eyebrow / field label · mono accent face · uppercase · tracking-wider
            </Body>
          </div>
          <div className="py-4">
            <Body size="lg" variant="lead">Lead text for introductions and hero subtitles.</Body>
            <Body size="sm" variant="muted" className="mt-1">
              Body size="lg" variant="lead" — leading-relaxed
            </Body>
          </div>
          <div className="py-4">
            <Body>Body text for general content, descriptions, and card copy. The workhorse.</Body>
            <Body size="sm" variant="muted" className="mt-1">Body — base · default (neutral-700)</Body>
          </div>
          <div className="py-4">
            <Body size="sm" variant="muted">Small muted text for captions, timestamps, and metadata.</Body>
            <Body size="sm" variant="muted" className="mt-1">Body size="sm" variant="muted"</Body>
          </div>
          <div className="py-4">
            <p className="text-neutral-800">
              Inline code: <Code>npm run dev</Code>
            </p>
            <Body size="sm" variant="muted" className="mt-1">Code — mono · 0.9em · bg-neutral-100 · rounded</Body>
          </div>
        </div>
      </SpecimenSection>

      {/* Raw scale */}
      <SpecimenSection title="Raw Scale Reference">
        <p className="text-xs text-neutral-500 max-w-2xl">
          The named steps behind the components — the only sizes that exist. If a step is missing, it gets
          added to <code className="font-inconsolata text-primary">app/system/theme.css</code> (that's how{" "}
          <code className="font-inconsolata text-primary">text-2xs</code> got in), never bracketed inline.
        </p>
        <div className="rounded-xl border border-neutral-200 px-5 divide-y divide-neutral-200">
          {rawSteps.map(({ cls, size, use }) => (
            <div key={cls} className="flex items-center gap-6 py-3">
              <span className="w-20 shrink-0 text-xs font-inconsolata text-primary">{cls}</span>
              <span className="w-16 shrink-0 text-xs font-inconsolata text-neutral-500 hidden sm:block">{size}</span>
              <span className={`${cls} text-neutral-800 min-w-0 truncate`}>The quick brown fox</span>
              <span className="ml-auto text-xs text-neutral-500 hidden md:block text-right">{use}</span>
            </div>
          ))}
        </div>
      </SpecimenSection>

      {/* Prose */}
      <SpecimenSection title="Prose">
        <p className="text-xs text-neutral-500 max-w-2xl">
          Wraps rich/CMS/markdown content you can't compose element-by-element — article bodies, block
          content fields. Its own READING scale: larger body, generous leading, capped at a 68ch measure,
          with the display face on headings.
        </p>
        <div className="rounded-xl border border-neutral-200 p-6">
          <Prose>
            <h3>Reading is a different job</h3>
            <p>
              Long-form content optimizes for sustained reading, not impact. Prose handles headings,
              paragraphs, lists, links, and inline <code>code</code> from the CMS.
            </p>
            <ul>
              <li>Unordered list item</li>
              <li>Another item with <a href="#prose">a link</a></li>
            </ul>
            <blockquote>Blockquotes render with a left border and italic style.</blockquote>
          </Prose>
        </div>
        <CodeBlock code={`<Prose html={article.content} />   // CMS / rich text
<Prose>{children}</Prose>           // composed`} />
      </SpecimenSection>

      {/* Wrap and case */}
      <SpecimenSection title="Wrap and case">
        <p id="wrap-and-case" className="text-xs text-neutral-500 max-w-2xl">
          Two rules every app and site inherits. <strong>Wrap:</strong> headings balance their lines and
          body copy wraps pretty, so no line ends on a lone word. It is plain CSS in the base layer (
          <code className="font-inconsolata text-primary">app/system/theme.css</code>), so CMS and markdown
          HTML gets it with no component involved. A browser without support wraps as before.{" "}
          <strong>Case:</strong> each text role has one case, applied by the component from{" "}
          <code className="font-inconsolata text-primary">app/lib/text-case.ts</code>, so a page renders the
          same whoever typed the field.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-neutral-200 p-5 space-y-2">
            <Label className="block">Before · text-wrap: wrap</Label>
            <div className="max-w-56 space-y-2">
              <Heading as="p" size="sm" className="[text-wrap-style:auto]">
                Homes that sell faster in every season
              </Heading>
              <Body size="sm" className="[text-wrap-style:auto]">
                Most listings sell in the first two weeks, so the price you open with matters most.
              </Body>
            </div>
          </div>
          <div className="rounded-xl border border-neutral-200 p-5 space-y-2">
            <Label variant="accent" className="block">
              After · balance + pretty
            </Label>
            <div className="max-w-56 space-y-2">
              <Heading as="p" size="sm">
                Homes that sell faster in every season
              </Heading>
              <Body size="sm">
                Most listings sell in the first two weeks, so the price you open with matters most.
              </Body>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-neutral-200 overflow-x-auto scrollbar-app">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-neutral-200">
                {["Role", "Case", "Typed", "Renders"].map((h) => (
                  <th key={h} className="px-4 py-2.5">
                    <Label>{h}</Label>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {caseRows.map((row) => (
                <tr key={row.role}>
                  <td className="px-4 py-2.5">
                    <Body size="sm">{row.role}</Body>
                  </td>
                  <td className="px-4 py-2.5">
                    <Code>{row.fn}</Code>
                  </td>
                  <td className="px-4 py-2.5">
                    <Body size="sm" variant="muted">
                      {row.typed}
                    </Body>
                  </td>
                  <td className="px-4 py-2.5">{row.renders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-neutral-500 max-w-2xl">
          Headings change the first letter only, so a proper noun is never lowered. Label case keeps
          acronyms (HVAC, FAQ) and punctuation, which the{" "}
          <code className="font-inconsolata text-primary">text-case</code> package alone would mangle.
          Sentence case keeps acronyms, inner capitals and the names in{" "}
          <code className="font-inconsolata text-primary">app/brand/proper-names.ts</code>, which a fork
          replaces. Any cased component takes{" "}
          <code className="font-inconsolata text-primary">textCase="none"</code> to keep a string exactly as
          typed.
        </p>
        <CodeBlock
          code={`/* Base layer: every heading and paragraph, CMS HTML included */
@layer base {
  h1, h2, h3, h4, h5, h6 { text-wrap: balance; }
  p, li, blockquote, figcaption, dd, dt, caption { text-wrap: pretty; }
}

<Heading>our story</Heading>                    // "Our story"
<Label>section label</Label>                   // "SECTION LABEL"
<Badge>market updates</Badge>                  // "Market Updates"
<Badge textCase="upper">sold</Badge>           // "SOLD"
<Button>Meet Our Team</Button>                 // "Meet our team"
<Heading textCase="none">iPhone repair</Heading> // as typed`}
        />
      </SpecimenSection>

      {/* Rules */}
      <SpecimenSection title="Rules">
        <RuleList
          rules={[
            { pass: true, text: "Compose pages from the typography components — Heading, Body, Label, Code" },
            { pass: true, text: "Decouple semantics from size: as= for the tag, size= for the visual step" },
            { pass: true, text: "One h1 per page; keep the semantic order even when sizes differ" },
            { pass: true, text: "Prose for CMS/markdown blobs you can't compose element-by-element" },
            { pass: true, text: "Let the component apply the case; textCase=\"none\" only for a string whose casing is the point" },
            { pass: false, text: "No &nbsp; or widow scripts: the base layer balances headings and wraps body copy pretty" },
            { pass: false, text: "No uppercase/capitalize classes or case functions on strings in pages" },
            { pass: false, text: "No raw <h1>–<h6> or ad-hoc text-*/font-* stacks in routes and blocks" },
            { pass: false, text: "No arbitrary sizes — the named steps are the whole menu" },
            { pass: false, text: "Don't use text-2xs in production UI — it exists for style-guide meta only" },
          ]}
        />
      </SpecimenSection>
    </div>
  );
}
