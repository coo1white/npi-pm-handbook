// 开发者模式右下角的小牌子：提醒这是自己电脑上的一份，点开看这一页从哪个文件来。正式版里没有
const zh = document.documentElement.lang.startsWith('zh'), say = zh
  ? { name: '开发者模式', note: '只在这台电脑上。例子都是编的。', source: '来自', state: '状态', checked: 'AI 核对', size: '窗口', links: '链接', errors: '脚本出错', none: '没有' }
  : { name: 'Developer mode', note: 'On this computer only. All examples are made up.', source: 'Source', state: 'State', checked: 'Checked by AI', size: 'Window', links: 'Links', errors: 'Script errors', none: 'none' };
let errors = 0; const box = document.createElement('div'); box.dataset.devMode = ''; const root = box.attachShadow({ mode: 'open' });
root.innerHTML = `<style>
details{position:fixed;right:12px;bottom:12px;z-index:9;max-width:min(360px,calc(100vw - 24px));font:13px/1.5 "IBM Plex Mono",monospace;color:#fff;background:#111;border:1px solid #777;border-radius:6px}
summary{padding:4px 10px;cursor:pointer}p{margin:0;padding:0 10px 6px}dl{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;margin:0;padding:0 10px 10px}dt{color:#bbb}dd{margin:0;overflow-wrap:anywhere}
@media print{details{display:none}}</style><details><summary>${say.name}</summary><p>${say.note}</p><dl></dl></details>`;
const list = root.querySelector('dl'), show = async () => {
  const at = await (await fetch('/__dev/page?url=' + encodeURIComponent(location.pathname))).json();
  const rows = [[say.source, at.source], [say.state, at.state || say.none], [say.checked, at.checkedByAI || say.none], [say.size, `${innerWidth} × ${innerHeight}`], [say.links, document.querySelectorAll('a[href]').length], [say.errors, errors || say.none]];
  list.replaceChildren(...rows.flatMap(([k, v]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; return [dt, dd]; }));
};
addEventListener('error', () => { errors++; if (root.querySelector('details').open) show(); }); addEventListener('resize', () => { if (root.querySelector('details').open) show(); });
root.querySelector('details').addEventListener('toggle', (e) => { if (e.target.open) show(); }); document.body.append(box);
