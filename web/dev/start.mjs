// 开发者模式：一条命令在自己电脑上打开网站。npm run dev --prefix web
// 只读仓库里公开的文字和编的例子，没有账号、密钥，也不碰线上的网站。规矩见 web/README.md「开发者模式」
// 缺了什么就说缺什么、怎么补，不自己装东西
import { spawn, spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), ROOT = path.join(WEB, '..'), more = process.argv.slice(2);
const stop = (what, why, fix) => { console.error(`打不开：${what}\n为什么：${why}\n怎么办：${fix}`); process.exit(1); };

const need = JSON.parse(fs.readFileSync(path.join(WEB, 'package.json'), 'utf8')).engines.node.replace(/[^\d.]/g, ''), older = (a, b) => { const [x, y] = [a, b].map((v) => v.split('.').map(Number)), i = x.findIndex((n, k) => n !== y[k]); return i >= 0 && x[i] < y[i]; };
if (older(process.versions.node, need)) stop(`Node 是 ${process.versions.node}`, `网站要 ${need} 以上`, '从 https://nodejs.org/ 装新的 LTS 版');
if (more.some((x) => /^--(host|allowed-hosts)(=|$)/.test(x))) stop('不能用 --host、--allowed-hosts', '开发者模式只给这台电脑用，开了它，同一个网络里的人都看得到', '去掉它。要在手机上看，先构建，再看 PR 里浏览器测试的截图');
const astro = path.join(WEB, 'node_modules/astro/bin/astro.mjs'); // package.json 的 bin 指的就是它
if (!fs.existsSync(astro)) stop('还没有装网站用的包', '第一次要先装', 'npm ci --prefix web');

let python = process.env.PYTHON;
if (!['stop', 'status', 'logs'].includes(more[0])) {
  // 把 Markdown 读成数据的是 Python。电脑上可能叫 python3、python、py，也可能在 .venv 里：能用的第一个就用它
  const inside = (folder) => [path.join(ROOT, folder, 'bin/python'), path.join(ROOT, folder, 'Scripts/python.exe')], ask = 'import sys, markdown, yaml, pymdownx; sys.exit(sys.version_info < (3, 12))';
  python = [process.env.PYTHON, ...inside('.venv'), ...inside('venv'), 'python3', 'python', 'py'].filter(Boolean).find((cmd) => spawnSync(cmd, ['-c', ask], { stdio: 'ignore' }).status === 0);
  if (!python) stop('找不到能用的 Python', '要 Python 3.12 以上，并且装好 requirements.txt', 'pip install -r requirements.txt');
  // 检查同时在读数据时不重新读（KEEP_DATA），见 check/dev.test.mjs
  if (!process.env.KEEP_DATA) for (const [cmd, args] of [[python, ['read/read.py']], [process.execPath, ['speech/get.mjs']], [process.execPath, ['design/tokens.mjs']]]) if (spawnSync(cmd, args, { cwd: WEB, stdio: 'inherit' }).status) process.exit(1);
}
// 这里被关掉时，网站也跟着关，不留在后台
const site = spawn(process.execPath, [astro, 'dev', ...more], { cwd: WEB, stdio: 'inherit', env: { ...process.env, ...(python && { PYTHON: python }), ASTRO_TELEMETRY_DISABLED: '1' } });
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => site.kill(signal));
site.on('close', (code) => process.exit(code ?? 0));
