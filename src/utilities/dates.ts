const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const one = (s: string) => { const [y, m] = s.split('-'); return m ? `${M[+m - 1]} ${y}` : y; };
export function period(d: { start: string; end?: string; datesVerified: boolean }) {
  if (!d.datesVerified) return '2005 – 2016 (dates to be confirmed)';
  return `${one(d.start)} – ${d.end ? one(d.end) : 'present'}`;
}
export const stageLabel = { executive: 'Executive leadership', leadership: 'Building and leading functions', engineering: 'Engineering foundations' } as const;
