// 要发布的这一份里，开发者模式一点不剩：没有小牌子、没有它的网址、没有本机地址、没有没打包的源文件
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { DIST } from './site.mjs'; import mode from '../dev/mode.mjs';
/** 每一样是什么，和怎么认出来。教程里会写 localhost 当例子，所以只看能打开、能加载的地方 */
const LOCAL = String.raw`(localhost|127\.\d|0\.0\.0\.0|\[::1\]|192\.168\.|10\.\d+\.\d|172\.(1[6-9]|2\d|3[01])\.)`;
const LEFT = [['小牌子', /data-dev-mode|dataset\.devMode/], ['开发者模式的网址', /\/__dev\//], ['Astro、Vite 的开发程序', /\/@(vite|id|fs)\/|astro-dev-toolbar|astro:scripts|import\.meta\.hot/], ['没打包的源文件', /((src|href)=["']?|import\s*\(?["']|from\s*["'])\/(src|dev|node_modules)\//], ['本机地址', new RegExp(String.raw`((src|href|action|content)=["']?|<loc>|url\(["']?|\]\(|[Ss]itemap: |"url":\s*"|srcset=["']?)(https?:|wss?:)?\/\/${LOCAL}`)], ['这台电脑上的文件夹', /(["'(=]|file:\/\/)(\/(home|Users|tmp|root|workspace)\/[\w.-]+\/|[A-Z]:[\\/]{1,2}Users[\\/])/]];
/** 脚本里连本机的地址也不行。文章里写 http://localhost:3000 当例子可以 */
const IN_SCRIPT = new RegExp(String.raw`["'\x60](https?|wss?):\/\/${LOCAL}`);
export const left = (text, script) => [...LEFT.filter(([, re]) => re.test(text)).map(([name]) => name), ...(script && IN_SCRIPT.test(text) ? ['脚本连本机'] : [])];
test('正式版里没有开发者模式的东西', () => {
  const bad = []; let n = 0; for (const f of fs.readdirSync(DIST, { recursive: true })) { if (!/\.(html|js|mjs|css|json|txt|md|xml|svg)$/.test(f) || /^(pagefind|stt|assets[\\/]vendor)[\\/]/.test(f)) continue; n++; for (const x of left(fs.readFileSync(path.join(DIST, f), 'utf8'), /js$/.test(f))) bad.push(`${f}：${x}`); }
  assert.deepEqual(bad, []); assert.ok(n > 400, `只看了 ${n} 个文件`);
  const all = fs.readdirSync(DIST, { recursive: true }).map(String); assert.deepEqual(all.filter((f) => /\.map$|(^|[\\/])(panel\.js|mode\.mjs|start\.mjs|\.env.*|\.data|\.astro)$/.test(f)), []);
});
test('漏进来的，抓得到', () => {
  for (const [name, text] of [['小牌子', '<div data-dev-mode></div>'], ['开发者模式的网址', "fetch('/__dev/page')"], ['Astro、Vite 的开发程序', '<script type="module" src="/@vite/client"></script>'], ['没打包的源文件', '<script src="/dev/panel.js"></script>'], ['本机地址', '<a href="http://localhost:4321/">'], ['这台电脑上的文件夹', '{"file":"/home/me/web/x"}']]) assert.deepEqual(left(text), [name]);
  for (const [name, text] of [['没打包的源文件', 'import "/dev/panel.js"'], ['没打包的源文件', '<script src=/src/x.ts>'], ['本机地址', "<a href='http://localhost:4321/'>"], ['本机地址', '<meta property="og:url" content="http://127.0.0.1:4321/">'], ['本机地址', '<loc>http://localhost:4321/</loc>'], ['本机地址', '<img src="//172.16.0.9/x">'], ['这台电脑上的文件夹', '{"file":"C:\\\\Users\\\\me"}'], ['这台电脑上的文件夹', "'C:/Users/me/x'"], ['这台电脑上的文件夹', '"/workspace/site/x"']]) assert.deepEqual(left(text), [name], text);
  assert.deepEqual(left("new WebSocket('ws://localhost:4321')", true), ['脚本连本机']); assert.deepEqual(left('打开 http://localhost:3000 看一眼'), []);
});
test('构建时，开发者模式什么都不接', () => { let n = 0; mode.hooks['astro:config:setup']({ command: 'build', injectScript: () => { n++; } }); assert.equal(n, 0); mode.hooks['astro:config:setup']({ command: 'dev', injectScript: () => { n++; } }); assert.equal(n, 1); assert.deepEqual(Object.keys(mode.hooks), ['astro:config:setup', 'astro:server:setup']); });
