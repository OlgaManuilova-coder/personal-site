// Publication lifecycle. Public builds show only APPROVED and PUBLISHED content.
// A preview build (PREVIEW=1, never deployed) also shows DRAFT and REVIEW, marked as such.
export const STATUSES = ['DRAFT', 'REVIEW', 'APPROVED', 'PUBLISHED', 'ARCHIVED'] as const;
export type Status = (typeof STATUSES)[number];
export const PREVIEW: boolean = typeof __PREVIEW__ !== 'undefined' && __PREVIEW__;

export function isVisible(status: Status): boolean {
  if (status === 'ARCHIVED') return false;
  if (status === 'APPROVED' || status === 'PUBLISHED') return true;
  return PREVIEW;
}

export function visible<T extends { status: Status }>(items: T[]): T[] {
  return items.filter((i) => isVisible(i.status));
}

/** First visible variant: lets provisional copy show in preview while public builds fall back to approved text. */
export function pick<T extends { status: Status }>(variants: T[]): T | undefined {
  return variants.find((v) => isVisible(v.status));
}

export const isDraft = (s: Status) => s !== 'APPROVED' && s !== 'PUBLISHED';
