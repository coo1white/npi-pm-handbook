// 开发者模式多出来的东西，全在这个文件和 panel.js 里。只有 astro dev 会接上；npm run build 时这里什么都不做，check/release.test.mjs 看着正式版里一点不剩
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
const WEB = path.join(import.meta.dirname, '..'), ROOT = path.join(WEB, '..'), json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8'));
/** 改了这些要重新读一遍，约 10 秒：正文、译文、题库、术语。src/ 里的 Astro 自己会看，static/ 里的小程序抄一份就行 */
const STATIC = path.join(WEB, 'static'), NEW = path.join(WEB, '.astro/read'), TEXT = ['docs', 'i18n', 'questions', 'terms', 'mkdocs.yml', 'mkdocs.en.yml', 'web/design/RULES.md'].map((f) => path.join(ROOT, f));
/** 这个网址是哪一页：从哪个文件来、写好没有、核对过没有。人在右下角看，AI 直接取 /__dev/page?url=… */
export const about = (url) => {
  const ready = json('src/config/ready.json').pages, review = json('src/config/review.json'), at = decodeURI(url).replace(/[?#].*/, '').replace(/index\.html$/, '');
  for (const lang of ['zh', 'en']) for (const p of Object.values(json(`.data/${lang}.json`).pages)) if (p.url === at) return { url: at, lang, source: (lang === 'zh' ? 'docs/' : 'i18n/en/') + p.src, state: ready[p.src] ? (ready[p.src][lang] ? 'ready' : 'revising') : 'not in ready.json', checkedByAI: review[p.src]?.[lang]?.date || null, markdown: at.replace(/\/$/, '.md') };
  const lang = /^\/(en\/|$)/.test(at) ? 'en' : 'zh', made = { '/': 'web/src/home/', '/zh/': 'web/src/home/' }[at];
  return { url: at, lang, source: made || 'web/src/pages/', state: made ? 'ready' : 'made by a program, or no such page', checkedByAI: null, markdown: null };
};
/** 只换内容变了的文件，没变的不动，页面不会多刷一次 */
const copy = (from, to) => { for (const f of fs.readdirSync(from, { recursive: true })) { const a = path.join(from, f), b = path.join(to, f); if (fs.statSync(a).isDirectory()) continue; const text = fs.readFileSync(a); if (fs.existsSync(b) && text.equals(fs.readFileSync(b))) continue; fs.mkdirSync(path.dirname(b), { recursive: true }); fs.writeFileSync(b, text); } };
const send = (r, code, body, type = 'application/json; charset=utf-8') => { r.statusCode = code; r.setHeader('content-type', type); r.end(body); };

export default {
  name: 'developer-mode',
  hooks: {
    'astro:config:setup': ({ command, injectScript }) => { if (command === 'dev') injectScript('page', `import ${JSON.stringify(path.join(import.meta.dirname, 'panel.js').split(path.sep).join('/'))};`); },
    'astro:server:setup': ({ server, logger }) => {
      server.middlewares.use((q, r, next) => {
        const u = new URL(q.url, 'http://local'), inside = path.join(WEB, 'dist', path.posix.normalize(u.pathname));
        if (u.pathname === '/__dev/page') return send(r, 200, JSON.stringify(about(u.searchParams.get('url') || '/'), null, 1));
        if (u.pathname === '/__dev/pages') return send(r, 200, JSON.stringify(['zh', 'en'].flatMap((l) => Object.values(json(`.data/${l}.json`).pages).map((p) => p.url)), null, 1));
        // 全文搜索的目录要构建过一次才有；有就拿来用，没有就只搜标题
        if (u.pathname.startsWith('/pagefind/') && fs.existsSync(inside) && fs.statSync(inside).isFile()) return send(r, 200, fs.readFileSync(inside), u.pathname.endsWith('.js') ? 'text/javascript' : u.pathname.endsWith('.json') ? 'application/json' : 'application/octet-stream');
        // 旧网址：正式版里每个是一页跳转，这里直接转过去
        const moved = u.pathname.endsWith('/') && json('.data/redirects.json')[decodeURI(u.pathname)]; if (moved) { r.writeHead(302, { location: moved }); return r.end(); }
        next();
      });
      const refresh = () => { for (const e of Object.values(server.environments)) e.moduleGraph.invalidateAll(); server.environments.client.hot.send({ type: 'full-reload' }); };
      let timer, busy = false, again = false;
      const read = () => {
        if (busy) { again = true; return; } busy = true; logger.info('文字改了，正在重新读，约 10 秒');
        const one = (cmd, args) => new Promise((ok) => { const p = spawn(cmd, args, { cwd: WEB, env: { ...process.env, READ_INTO: NEW } }); let out = ''; for (const s of [p.stdout, p.stderr]) s.on('data', (d) => { out += d; }); p.on('error', (e) => ok(String(e))); p.on('close', (code) => ok(code ? out : '')); });
        (async () => (await one(process.env.PYTHON || 'python3', ['read/read.py'])) || one(process.execPath, ['design/tokens.mjs']))().then((bad) => {
          busy = false; if (again) { again = false; return read(); }
          if (bad) return logger.error(`没有读成，页面还是旧的：\n${bad.trim()}`);
          for (const f of ['.data', '.public']) copy(path.join(NEW, f), path.join(WEB, f));
          refresh(); logger.info('读好了，页面已经刷新');
        });
      };
      server.watcher.add([...TEXT, STATIC]); server.watcher.on('all', (_, f) => {
        if (f.startsWith(STATIC + path.sep)) { copy(STATIC, path.join(WEB, '.public')); refresh(); }
        else if (TEXT.some((t) => f === t || f.startsWith(t + path.sep))) { clearTimeout(timer); timer = setTimeout(read, 300); }
      });
    },
  },
};
