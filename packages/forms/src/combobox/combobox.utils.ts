/**
 * The extra search text an option carries in its own `keywords` field. The
 * root is generic over its items, so the field is read defensively: anything
 * but an array counts as none, and entries that are not strings are skipped.
 */
export function getItemKeywords(item: unknown): string[] {
  if (item == null || typeof item !== "object") return [];

  const { keywords } = item as { keywords?: unknown };
  if (!Array.isArray(keywords)) return [];
  return keywords.filter((keyword) => typeof keyword === "string");
}
