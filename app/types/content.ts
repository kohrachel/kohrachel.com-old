import type { Descendant } from "slate";

export type { Descendant };

/**
 * Safely parse the raw JSONB `content` column into Slate's Descendant[].
 * Returns an empty array if the data is missing or malformed.
 */
export function parseContent(raw: unknown): Descendant[] {
  if (!Array.isArray(raw)) return [];

  return raw.filter(
    (item): item is Descendant =>
      typeof item === "object" && item !== null && "children" in item
  );
}
