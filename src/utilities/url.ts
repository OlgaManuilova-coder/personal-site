// Every internal link and asset goes through u(), so the base path changes in one place.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export function u(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}`;
}
