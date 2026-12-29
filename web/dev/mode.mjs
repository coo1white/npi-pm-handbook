// 开发者模式多出来的东西，全在这个文件和 panel.js 里。只有 astro dev 会接上；npm run build 时这里什么都不做，check/release.test.mjs 看着正式版里一点不剩
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
const WEB = path.join(import.meta.dirname, '..'), ROOT = path.join(WEB, '..'), json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8'));
/** 改了这些要重新读一遍，约 10 秒：正文、译文、题库、术语。src/ 里的 Astro 自己会看，static/ 里的小程序抄一份就行 */
const STATIC = path.join(WEB, 'static'), NEW = path.join(WEB, '.astro/read'), TEXT = ['docs', 'i18n', 'questions', 'terms', 'mkdocs.yml', 'mkdocs.en.yml', 'web/design/RULES.md'].map((f) => path.join(ROOT, f));
/** 数据正在重新读的那几秒，文件会不在：用上一次的 */
const kept = {}, data = (name) => { try { kept[name] = json(`.data/${name}.json`); } catch (e) { if (!kept[name]) throw e; } return kept[name]; };
const own = (o, k) => (Object.hasOwn(o, k) ? o[k] : undefined), exists = (f) => (fs.existsSync(path.join(ROOT, f)) ? f : null);
/** 这个网址是哪一页：从哪个文件来、写好没有、核对过没有。人在右下角看，AI 直接取 /__dev/page?url=… */
export const about = (url) => {
  const at = decodeURI(url).replace(/[?#].*/, '').replace(/index\.html$/, '');
  if (['/', '/en/', '/zh/'].includes(at)) return { url: at, lang: at === '/zh/' ? 'zh' : 'en', source: 'web/src/home/', state: 'ready', checkedByAI: null };
  for (const lang of ['zh', 'en']) for (const p of Object.values(data(lang).pages)) if (p.url === at) { const done = own(json('src/config/ready.json').pages, p.src); return { url: at, lang, source: exists((lang === 'zh' ? 'docs/' : 'i18n/en/') + p.src) || 'made by a program', state: done ? (done[lang] ? 'ready' : 'revising') : 'not in ready.json', checkedByAI: own(json('src/config/review.json'), p.src)?.[lang]?.date || null }; }
  return { url: at, lang: at.startsWith('/en/') ? 'en' : 'zh', source: 'made by a program, or no such page', state: null, checkedByAI: null };
};
/** 只换内容变了的文件，没变的不动，页面不会多刷一次 */
const copy = (from, to) => { for (const f of fs.readdirSync(from, { recursive: true })) { const a = path.join(from, f), b = path.join(to, f); if (fs.statSync(a).isDirectory()) continue; const text = fs.readFileSync(a); if (fs.existsSync(b) && text.equals(fs.readFileSync(b))) continue; fs.mkdirSync(path.dirname(b), { recursive: true }); fs.writeFileSync(b, text); } };
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.wasm': 'application/wasm', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.tsv': 'text/plain; charset=utf-8' };
const send = (r, code, body, type = 'application/octet-stream') => { r.statusCode = code; r.setHeader('content-type', type); r.end(body); };

export default {
  name: 'developer-mode',
  hooks: {
    'astro:config:setup': ({ command, injectScript }) => { if (command === 'dev') injectScript('page', `import ${JSON.stringify(path.join(import.meta.dirname, 'panel.js').split(path.sep).join('/'))};`); },
    'astro:server:setup': ({ server, logger }) => {
      server.middlewares.use((q, r, next) => {
        let u, name; try { u = new URL(q.url, 'http://local'); name = path.posix.normalize(decodeURI(u.pathname)); } catch { return send(r, 400, 'bad address', 'text/plain'); }
        /** 有这个文件就给，没有就算了 */
        const give = (folder) => { const f = path.join(WEB, folder, name); if (!f.startsWith(path.join(WEB, folder) + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return false; send(r, 200, fs.readFileSync(f), TYPE[path.extname(f)]); return true; };
        if (u.pathname === '/__dev/page') { try { return send(r, 200, JSON.stringify(about(u.searchParams.get('url') || '/'), null, 1), TYPE['.json']); } catch (e) { return send(r, e instanceof URIError ? 400 : 503, JSON.stringify({ error: e instanceof URIError ? 'url 写得不对' : '数据还没读好，等几秒再试' }), TYPE['.json']); } }
        if (u.pathname === '/__dev/pages') return send(r, 200, JSON.stringify(['zh', 'en'].flatMap((l) => Object.values(data(l).pages).map((p) => p.url)), null, 1), TYPE['.json']);
        // 全文搜索的目录要构建过一次才有；有就拿来用，没有就只搜标题
        if (name.startsWith('/pagefind/') && give('dist')) return;
        // 原样发布的文件自己给：开着的时候另外跑一次构建，这些文件会换一遍，Vite 记着的单子就不对了
        if (path.extname(name) && give('.public')) return;
        // 旧网址：正式版里每个是一页跳转，这里直接转过去
        const moved = u.pathname.endsWith('/') && own(data('redirects'), name); if (moved) { r.writeHead(302, { location: moved }); return r.end(); }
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
