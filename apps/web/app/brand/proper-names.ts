/**
 * Names that sentence case keeps capitalised: the brand's own names, places
 * and products its buttons mention. This is brand data, so it lives on the
 * swap surface (app/brand/). A fork replaces both lists with its own.
 *
 * Read by app/lib/text-case.ts `sentenceCase` (Button labels). Headings never
 * need this list: their case changes the first letter only, so a proper noun
 * cannot be lowered there.
 *
 * PROPER_PHRASES are kept whole, so "Get the Starter Kit" stays as written.
 * PROPER is one word at a time. Days, months and "I" are already in the lib.
 */
export const PROPER_PHRASES: readonly string[] = ["Starter Kit"];

export const PROPER: readonly string[] = [
  "Directus",
  "Twenty",
  "GitHub",
  "Google",
  "YouTube",
  "Instagram",
  "Facebook",
  "LinkedIn",
  "TikTok",
  "Discord",
];
