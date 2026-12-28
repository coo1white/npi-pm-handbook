// 要发布的这一份里，开发者模式一点不剩：没有小牌子、没有它的网址、没有本机地址、没有没打包的源文件
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { DIST } from './site.mjs'; import mode from '../dev/mode.mjs';
/** 每一样是什么，和怎么认出来。教程里会写 localhost 当例子，所以只看能打开、能加载的地方 */
const LEFT = [['小牌子', /data-dev-mode|dataset\.devMode/], ['开发者模式的网址', /\/__dev\//], ['Astro、Vite 的开发程序', /\/@(vite|id|fs)\/|astro-dev-toolbar|astro:scripts|import\.meta\.hot/], ['没打包的源文件', /(src|href)="\/(src|dev|node_modules)\//], ['本机地址', /(src|href|action)="(https?:)?\/\/(localhost|127\.|0\.0\.0\.0|\[::1\]|192\.168\.|10\.)/], ['这台电脑上的文件夹', /(["'(]|file:\/\/)\/(home|Users|tmp|root)\/[\w.-]+\//]];
export const left = (text) => LEFT.filter(([, re]) => re.test(text)).map(([name]) => name);
test('正式版里没有开发者模式的东西', () => {
  const bad = []; let n = 0; for (const f of fs.readdirSync(DIST, { recursive: true })) { if (!/\.(html|js|mjs|css|json|txt|md|xml|svg)$/.test(f) || /^(pagefind|stt|assets[\\/]vendor)[\\/]/.test(f)) continue; n++; for (const x of left(fs.readFileSync(path.join(DIST, f), 'utf8'))) bad.push(`${f}：${x}`); }
  assert.deepEqual(bad, []); assert.ok(n > 400, `只看了 ${n} 个文件`);
  const all = fs.readdirSync(DIST, { recursive: true }).map(String); assert.deepEqual(all.filter((f) => /\.map$|(^|[\\/])(panel\.js|mode\.mjs|start\.mjs|\.env.*|\.data|\.astro)$/.test(f)), []);
});
test('漏进来的，抓得到', () => {
  for (const [name, text] of [['小牌子', '<div data-dev-mode></div>'], ['开发者模式的网址', "fetch('/__dev/page')"], ['Astro、Vite 的开发程序', '<script type="module" src="/@vite/client"></script>'], ['没打包的源文件', '<script src="/dev/panel.js"></script>'], ['本机地址', '<a href="http://localhost:4321/">'], ['这台电脑上的文件夹', '{"file":"/home/me/web/x"}']]) assert.deepEqual(left(text), [name]);
  assert.deepEqual(left('打开 http://localhost:3000 看一眼'), []);
});
test('构建时，开发者模式什么都不接', () => { let n = 0; mode.hooks['astro:config:setup']({ command: 'build', injectScript: () => { n++; } }); assert.equal(n, 0); mode.hooks['astro:config:setup']({ command: 'dev', injectScript: () => { n++; } }); assert.equal(n, 1); assert.deepEqual(Object.keys(mode.hooks), ['astro:config:setup', 'astro:server:setup']); });
