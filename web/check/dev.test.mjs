// 开发者模式：真的开一次，打得开、只听本机、说得出每一页从哪来；关得掉
import test from 'node:test'; import assert from 'node:assert/strict'; import http from 'node:http'; import net from 'node:net'; import os from 'node:os'; import path from 'node:path'; import fs from 'node:fs'; import { spawn } from 'node:child_process';
const WEB = path.join(import.meta.dirname, '..'), free = () => new Promise((ok) => { const s = net.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const get = (port, u, host = '127.0.0.1') => new Promise((ok, no) => { const q = http.get({ host, port, path: u, timeout: 20000 }, (r) => { let t = ''; r.setEncoding('utf8'); r.on('data', (d) => { t += d; }); r.on('end', () => ok({ code: r.statusCode, text: t, to: r.headers.location })); }); q.on('error', no); q.on('timeout', () => q.destroy(new Error('等太久'))); });
test('一条命令打开；每种页都在；说得出从哪个文件来；别的电脑连不上', { timeout: 60000 }, async () => {
  const port = await free(); let out = '';
  // 别的检查同时在读 .data，所以这里不重新读（KEEP_DATA）；--ignore-lock：自己正开着开发者模式也能查
  const p = spawn(process.execPath, ['dev/start.mjs', '--port', String(port), '--ignore-lock'], { cwd: WEB, env: { ...process.env, KEEP_DATA: '1' } }); for (const s of [p.stdout, p.stderr]) s.on('data', (d) => { out += d; });
  try {
    let home; for (let i = 0; i < 150 && !home; i++) { home = await get(port, '/').catch(() => null) || await get(port, '/', '::1').catch(() => null); if (!home) await new Promise((ok) => setTimeout(ok, 200)); } assert.ok(home, `没有打开：\n${out}`);
    const host = await get(port, '/').then(() => '127.0.0.1', () => '::1');
    for (const [u, code] of [['/', 200], ['/zh/', 200], ['/en/chapters/', 200], ['/core/how-to/run-mil/', 200], ['/quiz/', 200], ['/titles.json', 200], ['/llms.txt', 200], ['/assets/downloads/project-book-en.html', 200], ['/nope/', 404]]) assert.equal((await get(port, u, host)).code, code, u);
    assert.match(home.text, /astro:scripts\/page\.js|dev\/panel\.js/); assert.match((await get(port, '/dev/panel.js', host)).text, /devMode/);
    const at = JSON.parse((await get(port, '/__dev/page?url=/en/core/how-to/run-mil/', host)).text); assert.deepEqual([at.source, at.lang, at.state], ['i18n/en/core/how-to/run-mil.md', 'en', 'ready']); assert.ok(fs.existsSync(path.join(WEB, '..', at.source)));
    const old = await get(port, '/how-to/run-mil/', host); assert.deepEqual([old.code, old.to], [302, '/core/how-to/run-mil/']);
    for (const list of Object.values(os.networkInterfaces())) for (const a of list) if (!a.internal && a.family === 'IPv4') await assert.rejects(get(port, '/', a.address), undefined, `${a.address} 连得上`);
  } finally { p.kill(); }
});
