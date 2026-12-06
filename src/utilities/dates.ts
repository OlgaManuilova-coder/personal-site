import { REVIEW } from './publish';
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const one = (s: string) => { const [y, m] = s.split('-'); return m ? `${M[+m - 1]} ${y}` : y; };
/** Role period. Roles without verified dates show no dates to visitors; the review build flags them. */
export function period(d: { start: string; end?: string; datesVerified: boolean }) {
  if (!d.datesVerified) return REVIEW ? 'Dates to be confirmed' : '';
  return `${one(d.start)} – ${d.end ? one(d.end) : 'present'}`;
}
export const stageLabel = { executive: 'Executive leadership', leadership: 'Building and leading functions', engineering: 'Engineering foundations' } as const;
