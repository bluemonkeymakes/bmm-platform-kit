import * as React from "react";
import { upperCase, upperCaseFirst } from "text-case";
import { PROPER as BRAND_PROPER, PROPER_PHRASES } from "~/brand/proper-names";

/**
 * One case per text role, applied by the component that draws the text.
 *
 * Content arrives as someone typed it: "market updates" in one CMS category
 * and "Market Updates" in the next, a tag in capitals, a status in lower case.
 * When pages pass that through, what renders depends on who typed it. So every
 * text role has a defined case and the components apply it, and a page renders
 * the same whatever the field holds (za, 2026-12-23, fleet-wide; ported from
 * bhreco-site-v1 where it shipped first).
 *
 * The map:
 *   upper         eyebrows, section labels, badges that are statuses
 *   labelCase     short labels: categories, tags, nav items
 *   firstUp       headings and titles: the first letter only
 *   sentenceCase  buttons: "Meet our team", not "Meet Our Team"
 *   (nothing)     prose and body copy
 *
 * Every cased component takes `textCase="none"` to keep text exactly as
 * written, for the rare string whose casing is itself the point.
 *
 * Built on the `text-case` package, but guarded. Its title and sentence
 * functions rewrite more than case: "charity: water" became "Charity Water",
 * parentheses vanished, and NWMLS became Nwmls. So headings get the one
 * change that cannot break a proper noun (the first letter), and labelCase
 * and sentenceCase keep acronyms and punctuation themselves.
 */

export type TextCase = "upper" | "label" | "first" | "sentence" | "none";

/** EYEBROWS AND STATUS BADGES. Everything up; the package handles accents. */
export function upper(text: string): string {
  return upperCase(text);
}

/** HEADINGS. The first letter up, the rest exactly as written. Safe on any string. */
export function firstUp(text: string): string {
  return upperCaseFirst(text);
}

const SMALL = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "in",
  "nor",
  "of",
  "on",
  "or",
  "per",
  "the",
  "to",
  "vs",
  "via",
]);
/** An all-capitals word of two to five characters is an acronym: HVAC, FAQ, NWMLS, API. */
const ACRONYM = /^[A-Z0-9]{2,5}$/;

/**
 * One word in Label Case: its first letter up, never split. The package's
 * capitalCase splits a word into parts before casing it, so "Skylark's" came
 * out "Skylark S", "CreativiTea" "Creativi Tea" and "95,000" "95 000". A word
 * in capitals is brought down first ("UPDATES" to "Updates"); any other word
 * keeps the rest of its letters as written.
 */
function wordCase(word: string): string {
  if (!/\p{L}/u.test(word)) return word;
  const shouting = !/\p{Ll}/u.test(word);
  return upperCaseFirst(shouting ? word.toLowerCase() : word);
}

/**
 * SHORT LABELS (categories, tags, nav). Title case that keeps what the package
 * would lose: acronyms stay (HVAC, FAQ), punctuation stays where it was, and
 * small words inside the label stay small ("Buying and Selling").
 */
export function labelCase(text: string): string {
  const words = text.trim().split(/(\s+)/);
  let seenWord = false;
  return words
    .map((part) => {
      if (/^\s+$/.test(part) || part === "") return part;
      // Split off leading and trailing punctuation so "(hvac)" or "water:" keep theirs.
      const m = part.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u);
      const [, lead, core, trail] = m ?? ["", "", part, ""];
      if (!core) return part;
      let cased: string;
      if (ACRONYM.test(core)) cased = core;
      else if (seenWord && SMALL.has(core.toLowerCase())) cased = core.toLowerCase();
      else if (/[-/]/.test(core))
        cased = core
          .split(/([-/])/)
          .map((p) => (/[-/]/.test(p) ? p : wordCase(p)))
          .join("");
      else cased = wordCase(core);
      seenWord = true;
      return `${lead}${cased}${trail}`;
    })
    .join("");
}

/** Words every sentence keeps capitalised, whatever the brand. */
const UNIVERSAL_PROPER = [
  "I",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const PROPER = new Set([...UNIVERSAL_PROPER, ...BRAND_PROPER]);

/**
 * BUTTONS. The first letter up (when `first`), and of each sentence after a
 * full stop, question or exclamation mark. Every other word is lowered,
 * unless it is an acronym (FAQ, API), has a capital inside it (GitHub), or is
 * a name in the brand's proper-names list. Punctuation, numbers and spacing
 * stay. `first: false` leaves the first word as it is too.
 */
export function sentenceCase(text: string, { first = true }: { first?: boolean } = {}): string {
  // Keep the brand phrases whole: mark their characters as untouchable.
  const keep = new Array<boolean>(text.length).fill(false);
  for (const phrase of PROPER_PHRASES) {
    let at = text.indexOf(phrase);
    while (at !== -1) {
      for (let i = at; i < at + phrase.length; i++) keep[i] = true;
      at = text.indexOf(phrase, at + phrase.length);
    }
  }
  let seenWord = !first;
  return text.replace(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu, (word, offset: number) => {
    // A word after a full stop, question or exclamation mark starts a new sentence.
    const startsSentence = /[.?!]\s+$/.test(text.slice(0, offset));
    const isFirst = !seenWord || startsSentence;
    seenWord = true;
    if (keep[offset]) return word;
    if (isFirst) return upperCaseFirst(word);
    const bare = word.replace(/[.]+$/, "");
    if (ACRONYM.test(bare) || PROPER.has(bare) || /\p{Ll}\p{Lu}/u.test(word)) return word;
    return /^\p{Lu}[\p{Ll}'’.-]*$/u.test(word) ? word.toLowerCase() : word;
  });
}

/**
 * A button's label in sentence case. The text may sit in the button itself or,
 * with asChild, inside the one element it wraps (a link). Only the first piece
 * of text is cased: React cannot tell text written into the page from a value
 * put in ({firstName}), and "Call {firstName}" must not become "Call leo", so
 * whatever follows the first piece is left as it is.
 */
export function sentenceCaseChildren(children: React.ReactNode): React.ReactNode {
  if (
    React.isValidElement<{ children?: React.ReactNode }>(children) &&
    children.props.children !== undefined
  ) {
    return React.cloneElement(children, undefined, sentenceCaseChildren(children.props.children));
  }
  let started = false;
  return React.Children.map(children, (child) => {
    if (started || child === null || child === undefined || typeof child === "boolean")
      return child;
    if (typeof child === "string") {
      if (!child.trim()) return child;
      started = true;
      return sentenceCase(child);
    }
    started = true;
    return child;
  });
}

/**
 * Apply a case to a component's children: the strings in them, with React
 * elements left as they are. A heading written as <Heading>{title}</Heading>
 * gets its case; one that wraps an icon or a link keeps the markup.
 *
 * Each string keeps the spaces at its ends. JSX splits `+{extra} more` into
 * "+", 2 and " more", and the cases trim, so without this a badge read "+2More".
 */
export function caseChildren(
  children: React.ReactNode,
  fn: (text: string) => string,
): React.ReactNode {
  // A heading's case is its first letter only, so it applies to the first
  // words alone: "{name} at a glance" arrives as two strings, and casing each
  // gave "Alabama Hill At a glance".
  const firstOnly = fn === firstUp;
  let started = false;
  return React.Children.map(children, (child) => {
    if (typeof child !== "string") return child;
    const [, lead, core, trail] = child.match(/^(\s*)([\s\S]*?)(\s*)$/) ?? ["", "", child, ""];
    if (!core || (firstOnly && started)) return child;
    started = true;
    return `${lead}${fn(core)}${trail}`;
  });
}

const CASE = {
  upper,
  label: labelCase,
  first: firstUp,
} as const;

/**
 * The one call a component makes: its children in the given role's case.
 * `none` returns them untouched; `sentence` takes the button path (first piece only).
 */
export function cased(children: React.ReactNode, textCase: TextCase): React.ReactNode {
  if (textCase === "none") return children;
  if (textCase === "sentence") return sentenceCaseChildren(children);
  return caseChildren(children, CASE[textCase]);
}
