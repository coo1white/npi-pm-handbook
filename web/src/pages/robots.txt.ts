import { SITE } from '../lib/site';
export const GET = () => new Response(`# Page list for AI agents, with a Markdown copy of every finished page: ${SITE}/llms.txt\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/en/sitemap.xml\n`);
