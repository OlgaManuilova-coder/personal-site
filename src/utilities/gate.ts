// A page whose section has no visible content is not generated (no empty pages, nothing unapproved in public).
import { enabledSections } from './sections';
export async function single(section: string, props: Record<string, unknown> = {}) {
  return (await enabledSections()).has(section) ? [{ params: { slug: undefined }, props }] : [];
}
