import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Fleet wrap rule (bluemonkeymakes docs, standards/design-system.md "Wrap";
 * za 2026-12-23): headings balance and body copy wraps pretty from the base
 * layer (system/theme.css), so markup that never touches a component gets it.
 *
 * No ui component sets it with text-balance or text-pretty. Those utilities
 * are the text-wrap shorthand, which also sets the wrap mode, and Tailwind
 * emits them after `truncate`, so a truncated Heading wrapped onto several
 * lines instead of ending in an ellipsis (bhreco-site #896). Components set
 * the longhand [text-wrap-style:…].
 */
const dir = __dirname;
const theme = readFileSync(resolve(dir, "../../system/theme.css"), "utf8");
const squash = (s: string) => s.replace(/\s+/g, " ");

describe("text wrap", () => {
  it("balances headings and pretty-wraps body copy in the base layer", () => {
    const css = squash(theme);
    expect(css).toContain("h1, h2, h3, h4, h5, h6 { text-wrap: balance; }");
    expect(css).toContain("p, li, blockquote, figcaption, dd, dt, caption { text-wrap: pretty; }");
  });

  it("no ui component uses the text-wrap shorthand utilities", () => {
    const hits = readdirSync(dir)
      .filter((f) => f.endsWith(".tsx") && !f.includes(".test."))
      .flatMap((f) =>
        readFileSync(join(dir, f), "utf8")
          .split("\n")
          .map((line, i) => ({ f, i: i + 1, line }))
          .filter(
            ({ line }) =>
              !/^\s*(\/\/|\*|\/\*)/.test(line) &&
              /(['"`\s])text-(balance|pretty)(['"`\s])/.test(line),
          ),
      )
      .map(({ f, i }) => `${f}:${i}`);
    expect(hits).toEqual([]);
  });
});
