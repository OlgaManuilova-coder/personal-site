import type { Status } from '../utilities/publish';
// Legal pages are commitments: they stay in REVIEW until the owner approves them.
export const legal: { label: string; href: string; status: Status }[] = [
  { label: 'Privacy', href: '/privacy/', status: 'REVIEW' },
  { label: 'Terms', href: '/terms/', status: 'REVIEW' },
];
