import * as React from "react";
import { describe, expect, it } from "vitest";
import {
  caseChildren,
  cased,
  firstUp,
  labelCase,
  sentenceCase,
  sentenceCaseChildren,
  upper,
} from "./text-case";

/* Cases ported from bhreco-site-v1 (lib/text-case.spec.ts), where each guard
   below was added after the text-case package mangled real content. */

describe("labelCase", () => {
  it.each([
    ["market updates", "Market Updates"],
    ["MARKET UPDATES", "Market Updates"],
    ["hvac", "Hvac"],
    ["HVAC", "HVAC"],
    ["plumbing & electrical", "Plumbing & Electrical"],
    ["buying and selling", "Buying and Selling"],
    ["the big dark", "The Big Dark"],
    ["charity: water", "Charity: Water"],
    ["(HVAC) repair", "(HVAC) Repair"],
    ["first-time buyers", "First-Time Buyers"],
    ["NWMLS", "NWMLS"],
    ["q1 2026", "Q1 2026"],
    // A word is cased, never split. The package's capitalCase split at an
    // apostrophe, an inner capital and a comma.
    ["Skylark's Café", "Skylark's Café"],
    ["coconut kenny’s", "Coconut Kenny’s"],
    ["CreativiTea", "CreativiTea"],
    ["Övn", "Övn"],
    ["95,000", "95,000"],
    ["$62,000", "$62,000"],
    ["mount baker's best", "Mount Baker's Best"],
    ["", ""],
  ])("%s -> %s", (input, expected) => {
    expect(labelCase(input)).toBe(expected);
  });
});

describe("firstUp", () => {
  it("touches only the first letter, so a proper noun is never lowered", () => {
    expect(firstUp("whatcom County Real Estate HUB")).toBe("Whatcom County Real Estate HUB");
    expect(firstUp("charity: water")).toBe("Charity: water");
    expect(firstUp("The big dark (welcome to the pacific northwest)")).toBe(
      "The big dark (welcome to the pacific northwest)",
    );
  });
});

describe("upper", () => {
  it("raises everything and keeps punctuation", () => {
    expect(upper("for sale")).toBe("FOR SALE");
    expect(upper("charity: water")).toBe("CHARITY: WATER");
  });
});

describe("sentenceCase, for buttons", () => {
  it("lowers the words after the first", () => {
    expect(sentenceCase("Meet Our Team")).toBe("Meet our team");
    expect(sentenceCase("Talk to an Agent")).toBe("Talk to an agent");
    expect(sentenceCase("Get My Valuation")).toBe("Get my valuation");
  });

  it("keeps acronyms, inner capitals, days, and the brand's proper names", () => {
    expect(sentenceCase("Read the FAQ")).toBe("Read the FAQ");
    expect(sentenceCase("Watch on YouTube")).toBe("Watch on YouTube");
    expect(sentenceCase("Book a Call on Monday")).toBe("Book a call on Monday");
    // From app/brand/proper-names.ts: a phrase kept whole, and a single word.
    expect(sentenceCase("Get the Starter Kit")).toBe("Get the Starter Kit");
    expect(sentenceCase("Follow Us On Discord")).toBe("Follow us on Discord");
  });

  it("starts a new sentence after a question or full stop, and leaves numbers and symbols", () => {
    expect(sentenceCase("Just want a number? Request a Valuation")).toBe(
      "Just want a number? Request a valuation",
    );
    expect(sentenceCase("Call (360) 389-3894")).toBe("Call (360) 389-3894");
    expect(sentenceCase("see all 24 photos")).toBe("See all 24 photos");
  });
});

describe("sentenceCaseChildren", () => {
  it("cases the first piece only, so a name put in after it stays as written", () => {
    const out = React.Children.toArray(sentenceCaseChildren(["Message ", "Leo"]));
    expect(out).toEqual(["Message ", "Leo"]);
    expect(React.Children.toArray(sentenceCaseChildren("Send Message"))).toEqual(["Send message"]);
  });

  it("reaches the text inside the one element an asChild button wraps", () => {
    const link = sentenceCaseChildren(
      React.createElement("a", { href: "/team" }, "Meet Our Team"),
    ) as React.ReactElement<{ children: React.ReactNode }>;
    expect(React.Children.toArray(link.props.children)).toEqual(["Meet our team"]);
  });
});

describe("caseChildren", () => {
  it("a heading's first letter goes up once, not at the start of every piece", () => {
    // <Heading>{name} at a glance</Heading>: the children are the name and " at a glance".
    expect(
      React.Children.toArray(caseChildren(["Alabama Hill", " at a glance"], firstUp)).join(""),
    ).toBe("Alabama Hill at a glance");
    expect(
      React.Children.toArray(caseChildren(["alabama Hill", " at a glance"], firstUp)).join(""),
    ).toBe("Alabama Hill at a glance");
  });

  it("keeps the spaces between the pieces JSX splits text into", () => {
    // <Badge>+{extra} more</Badge>: the children are "+", 2 and " more".
    const out = caseChildren(["+", 2, " more"], labelCase);
    expect(React.Children.toArray(out).join("")).toBe("+2 More");
  });

  it("leaves a string of only spaces alone", () => {
    expect(React.Children.toArray(caseChildren(["a", " ", "b"], upper)).join("")).toBe("A B");
  });
});

describe("cased", () => {
  it("none is the escape hatch: text comes back exactly as written", () => {
    expect(cased("iPhone repair", "none")).toBe("iPhone repair");
  });

  it("routes each role to its case", () => {
    const flat = (n: React.ReactNode) => React.Children.toArray(n).join("");
    expect(flat(cased("new", "upper"))).toBe("NEW");
    expect(flat(cased("market updates", "label"))).toBe("Market Updates");
    expect(flat(cased("our story", "first"))).toBe("Our story");
    expect(flat(cased("Meet Our Team", "sentence"))).toBe("Meet our team");
  });
});
