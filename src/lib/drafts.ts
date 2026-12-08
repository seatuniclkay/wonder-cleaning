/**
 * Content marked `status: "draft"` needs client confirmation before going live.
 * Drafts render (with a visible label) in development, or anywhere SHOW_DRAFT_CONTENT=true.
 */
const showDrafts =
  process.env.SHOW_DRAFT_CONTENT === "true" ||
  (process.env.SHOW_DRAFT_CONTENT !== "false" && process.env.NODE_ENV === "development");

export type ContentStatus = "verified" | "draft";

export function published<T extends { status: ContentStatus }>(items: T[]): T[] {
  return showDrafts ? items : items.filter((item) => item.status === "verified");
}

export function verifiedOnly<T extends { status: ContentStatus }>(items: T[]): T[] {
  return items.filter((item) => item.status === "verified");
}
