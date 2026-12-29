// 一条命令跑全部检查：node check/all.mjs。先 npm run build。每一项都跑完再报，不停在第一个错上
import { spawn } from 'node:child_process'; import path from 'node:path'; import fs from 'node:fs';
const WEB = path.join(import.meta.dirname, '..'), ROOT = path.join(WEB, '..'), PY = process.env.PYTHON || 'python3', env = { ...process.env, SITE_DIR: path.join(WEB, 'dist') };
const run = (name, cmd, args, cwd = WEB, more = {}) => new Promise((ok) => { const p = spawn(cmd, args, { cwd, env: { ...env, ...more } }); let out = ''; p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; }); p.on('error', (e) => ok([name, 1, String(e)])); p.on('close', (code) => ok([name, code, out])); });
const jobs = [
  run('外观守规则', 'node', ['design/check.mjs', 'dist']),
  run('外观检查自己抓不抓得到坏例子', 'node', ['--test', 'check/rules.test.mjs']),
  run('新设计系统的检查抓不抓得到坏例子', 'node', ['--no-warnings', '--test', 'check/system-check.test.mjs']),
  run('首页说的话是真的：答案卡、引文、链接、字体', 'node', ['--test', 'check/home.test.mjs']),
  run('首页带路：一句话对到哪一件事', 'node', ['--test', 'check/way.test.mjs']),
  run('中文设计规范跟得上 RULES.md', 'node', ['--test', 'check/system.test.mjs']),
  run('断链、断锚点、没渲染的 Markdown', PY, ['scripts/check_site.py', 'web/dist'], ROOT),
  run('网址、页头、译文、sitemap', 'node', ['--test', 'check/pages.test.mjs']),
  run('给 AI 读的那一份', 'node', ['--test', 'check/agent.test.mjs']),
  run('数据守 DATA.md：字段、链接、编号、图、核对记录', 'node', ['--test', 'check/data.test.mjs']),
  run('像读者一样点', 'node', ['--test', 'check/reader.test.mjs']),
  run('问答框和搜索怎么比词', 'node', ['--test', 'check/words.test.mjs']),
  run('窄手机上九章的图不出屏幕', 'node', ['--test', 'check/narrow.test.mjs']),
  run('正式版里没有开发者模式', 'node', ['--test', 'check/release.test.mjs']),
  run('开发者模式打得开，只在本机', 'node', ['--test', 'check/dev.test.mjs']),
  run('打开时下载什么、搜索第一条、长图和甘特图', 'node', ['--test', 'check/first-load.test.mjs']),
  run('每一页一秒内打开', 'node', ['--test', 'check/speed.test.mjs']),
  // 这份测试在 tests/quiz/，那里不一定装过 jsdom；告诉它用 web/node_modules 里的这一份
  run('做题页原来的测试', 'node', ['--test', 'tests/quiz/quiz.test.js'], ROOT, { NODE_PATH: [path.join(WEB, 'node_modules'), process.env.NODE_PATH].filter(Boolean).join(path.delimiter) }),
];
let bad = 0;
for (const [name, code, out] of await Promise.all(jobs)) { const n = (out.match(/^(?:# |ℹ )pass (\d+)/m) || [])[1]; console.log(`${code ? '✗' : '✓'} ${name}${n ? `（${n} 项）` : ''}`); for (const l of out.split('\n')) if (/^(?:# )?提醒：/.test(l)) console.log('  ' + l.replace(/^# /, '')); if (code) { bad++; console.log(out.split('\n').filter((l) => !/^\s*$|^(ok|✔|▶)|duration_ms|^\s+\.\.\.|^\s+---/.test(l)).slice(0, 60).join('\n')); } }
// 现在线上没有语音文件，只提醒。以后加上了，在 CI 里设 LIVE=1：少了就不放行，不会悄悄少一个功能
if (!fs.existsSync(path.join(WEB, 'dist/stt/transformers.min.js'))) { if (process.env.LIVE) bad++; console.log((process.env.LIVE ? '✗ ' : '提醒：') + '这次没有语音文件，「开口练」不能转文字。要加上，见 web/README.md 最后一节'); }
process.exit(bad ? 1 : 0);
