// 每种语言一份 sitemap。修订中的页也在：正文还有用，网址也不变，搜索引擎早就认得；拿掉再放回来，读者反而找不到。
// 只收该让搜索引擎收的页；日期是那一页最后一次进 main 的日子
import { SITE } from './site';
import { base, CHAPTERS, homeUrl, site, type Lang, type Page } from './data';
export const sitemap = (l: Lang) => {
  const b = base(l), pages = Object.values<Page>(site[l].pages).filter((p) => !/(^|\/)_|^en\.md$/.test(p.src));
  const rows = [...pages.map((p) => [p.url, p.date]), ...['ask/', 'chapters/', ...CHAPTERS.map((c) => `chapters/${c.id}/`), 'projects/', 'toolbox/', 'terms/'].map((u) => [b + u, ''])];
  rows.sort((x, y) => (x[0] === homeUrl(l) ? -1 : y[0] === homeUrl(l) ? 1 : x[0] < y[0] ? -1 : 1));
  const xml = rows.map(([u, d]) => `  <url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xml}\n</urlset>\n`, { headers: { 'content-type': 'application/xml' } });
};
