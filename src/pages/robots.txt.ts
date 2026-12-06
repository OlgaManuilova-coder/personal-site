import type { APIRoute } from 'astro';
// robots.txt with the sitemap address. Note: crawlers read robots.txt only at a domain root, so this file takes
// effect after the move to a custom domain; on the project subpath the sitemap is still found via the page head.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const preview = __PREVIEW__;
  const body = preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
