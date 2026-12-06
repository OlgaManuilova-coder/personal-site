// Which sections appear in navigation: a section with no visible content is hidden, not shown empty.
import { getCollection } from 'astro:content';
import { visible } from './publish';

export async function visibleEntries<C extends 'frameworks' | 'resources' | 'academy' | 'insights'>(c: C) {
  const all = await getCollection(c);
  return visible(all.map((e) => ({ ...e, status: e.data.status }))).map(({ status: _s, ...e }) => e) as typeof all;
}

export async function enabledSections(): Promise<Set<string>> {
  const on = new Set(['home', 'about', 'frameworks', 'work']);
  for (const c of ['resources', 'academy', 'insights'] as const) {
    if ((await visibleEntries(c)).length > 0) on.add(c);
  }
  return on;
}
