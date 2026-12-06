// Which sections exist in this build: a section with no visible content is not built and not linked.
import { getCollection, type CollectionKey } from 'astro:content';
import { visible, isVisible, REVIEW, PREVIEW } from './publish';
import { site } from '../data/site';

export async function visibleEntries<C extends CollectionKey>(c: C) {
  const all = await getCollection(c);
  // Placeholder templates (no real content) appear only in the editorial review build.
  const real = all.filter((e: any) => !e.data.placeholder || (PREVIEW && REVIEW));
  return visible(real.map((e: any) => ({ ...e, status: e.data.status }))).map(({ status: _s, ...e }: any) => e) as typeof all;
}

const has = async (c: CollectionKey, filter: (e: any) => boolean = () => true) => (await visibleEntries(c)).filter(filter).length > 0;

export async function enabledSections(): Promise<Set<string>> {
  const on = new Set<string>();
  if (!isVisible(site.identityStatus)) return on; // holding mode: nothing personal is linked
  if (await has('hero')) on.add('home');
  if (await has('profile', (e) => e.data.page === 'profile')) on.add('profile');
  if (await has('career')) on.add('career');
  if (await has('journey')) on.add('journey');
  if (await has('banking')) on.add('banking');
  if (await has('frameworks')) on.add('frameworks');
  for (const c of ['insights', 'resources', 'academy', 'books'] as const) if (await has(c)) on.add(c);
  if (await has('profile', (e) => e.data.page === 'work')) on.add('work');
  return on;
}
