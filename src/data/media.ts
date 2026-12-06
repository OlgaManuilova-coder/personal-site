// Video and download files live in /media (outside public/). scripts/copy-media.mjs copies a file
// into the build only when its status is visible for that build, so unapproved media never ships.
import type { Status } from '../utilities/publish';

export type Media = { id: string; file: string; title: string; poster?: string; status: Status; source: string };

export const media: Media[] = [
  // Social preview image with the owner's name: copied into a build only when visible (identity approval).
  { id: 'og', file: 'brand/og.png', title: 'Social preview', status: 'VERIFIED', source: 'Generated from the identity settings in src/data/site.ts' },
  // Hero photograph (Dubai financial district), supplied by the owner. Not present yet.
  // Taken from the owner's LinkedIn banner (supplied 6 Dec 2026). Low resolution (700×396); the original photo and its
  // licence are still needed before publication.
  { id: 'hero-desktop', file: 'hero/dubai-banner.jpg', title: 'Dubai, from the owner\'s LinkedIn banner', status: 'REVIEWED', source: 'Owner LinkedIn banner, supplied 6 Dec 2026; licence of the photo to be confirmed' },
  { id: 'hero-mobile', file: 'hero/dubai-banner-mobile.jpg', title: 'Dubai, mobile crop of the banner photo', status: 'REVIEWED', source: 'Owner LinkedIn banner, supplied 6 Dec 2026' },
  { id: 'aa-teaser', file: 'videos/assured-autonomy.mp4', poster: 'videos/assured-autonomy.jpg', title: 'Assured Autonomy in one minute', status: 'REVIEWED', source: 'Video made for the LinkedIn post of 8 Dec 2026; awaiting owner approval for the website' },
  { id: 'sdlc-learn', file: 'videos/agentic-sdlc-learn.mp4', poster: 'videos/agentic-sdlc-learn.jpg', title: 'Agentic SDLC, Learn edition', status: 'REVIEWED', source: 'Owner-requested video with the name Olga Manuilova; awaiting owner approval for the website' },
];

export const mediaById = (id?: string) => media.find((m) => m.id === id);
