// Publication lifecycle (v2 approval semantics, docs/CONTENT_MODEL.md):
//   DRAFT     editorial draft: written for the site, not yet checked against a source or the owner
//   VERIFIED  source verified: matches an owner document (CV v4, LinkedIn, a public repository), not yet reviewed for the website
//   REVIEWED  owner reviewed: the owner has read it, publication not yet approved
//   APPROVED  explicitly approved by the owner for website publication
//   PUBLISHED approved and live
//   ARCHIVED  never shown
// The public build shows only APPROVED and PUBLISHED. A preview build (PREVIEW=1, never deployed) shows the rest, labelled.
export const STATUSES = ['DRAFT', 'VERIFIED', 'REVIEWED', 'APPROVED', 'PUBLISHED', 'ARCHIVED'] as const;
export type Status = (typeof STATUSES)[number];
export const PREVIEW: boolean = typeof __PREVIEW__ !== 'undefined' && __PREVIEW__;
/** Editorial review mode: status labels, open questions and sources are rendered. Never in clean or public builds. */
export const REVIEW: boolean = PREVIEW && typeof __PREVIEW_MODE__ !== 'undefined' && __PREVIEW_MODE__ === 'review';
export const CLEAN: boolean = PREVIEW && !REVIEW;

export const isPublishable = (s: Status) => s === 'APPROVED' || s === 'PUBLISHED';
export function isVisible(status: Status): boolean {
  if (status === 'ARCHIVED') return false;
  return isPublishable(status) || PREVIEW;
}
export function visible<T extends { status: Status }>(items: T[]): T[] {
  return items.filter((i) => isVisible(i.status));
}
/** First visible variant. */
export function pick<T extends { status: Status }>(variants: T[]): T | undefined {
  return variants.find((v) => isVisible(v.status));
}
export const isDraft = (s: Status) => !isPublishable(s);
export const statusLabel: Record<Status, string> = {
  DRAFT: 'Editorial draft', VERIFIED: 'Source verified', REVIEWED: 'Owner reviewed',
  APPROVED: 'Approved', PUBLISHED: 'Published', ARCHIVED: 'Archived',
};
