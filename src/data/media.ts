// Video and download files live in /media (outside public/). scripts/copy-media.mjs copies a file
// into the build only when its status is visible for that build, so unapproved media never ships.
import type { Status } from '../utilities/publish';

export type Media = { id: string; file: string; title: string; poster?: string; status: Status; source: string };

export const media: Media[] = [
  // Social preview image with the owner's name: copied into a build only when visible (identity approval).
  { id: 'og', file: 'brand/og.png', title: 'Social preview', status: 'VERIFIED', source: 'Generated from the identity settings in src/data/site.ts' },
  // Hero photograph (Dubai financial district), supplied by the owner. Not present yet.
  { id: 'hero-desktop', file: 'hero/dubai-desktop.jpg', title: 'Hero photograph, desktop crop', status: 'DRAFT', source: 'Owner-supplied photograph (pending); licence or ownership to be confirmed' },
  { id: 'hero-mobile', file: 'hero/dubai-mobile.jpg', title: 'Hero photograph, mobile crop', status: 'DRAFT', source: 'Owner-supplied photograph (pending)' },
  { id: 'aa-teaser', file: 'videos/assured-autonomy.mp4', poster: 'videos/assured-autonomy.jpg', title: 'Assured Autonomy in one minute', status: 'REVIEWED', source: 'Video made for the LinkedIn post of 8 Dec 2026; awaiting owner approval for the website' },
  { id: 'sdlc-learn', file: 'videos/agentic-sdlc-learn.mp4', poster: 'videos/agentic-sdlc-learn.jpg', title: 'Agentic SDLC, Learn edition', status: 'REVIEWED', source: 'Owner-requested video with the name Olga Manuilova; awaiting owner approval for the website' },
];

export const mediaById = (id?: string) => media.find((m) => m.id === id);
