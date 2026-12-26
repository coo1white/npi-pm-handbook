// 把设计规范做成一套可以打开看的文件（Design System 页）：node design/system.mjs 输出文件夹。先 npm run build。
// 数值全部从 RULES.md 读，样式全部从真的样式表剪，页面上的字全部从做好的网站剪；这里只写怎么拼。中文说明在 design/system/。
import fs from 'node:fs'; import path from 'node:path';
import { rules, BREAK, FONT } from './tokens.mjs'; import { contrast } from './check.mjs'; import * as ZH from './system/words.mjs'; import { previews } from './system/previews.mjs';
const HERE = import.meta.dirname, file = (f) => fs.readFileSync(path.join(HERE, f), 'utf8');
export const TITLE = 'Yokoten Design System', NAMESPACE = 'Yokoten';
export const R = rules();

/* ---- RULES.md 里 tokens.mjs 没读的几张表 ---- */
export const md = file('RULES.md');
export const table = (...head) => { const t = md.split(/\n(?!\|)/).map((b) => b.trim()).filter((b) => b.startsWith('|')).map((b) => b.split('\n').map((l) => l.slice(1, -1).split('|').map((c) => c.trim()))).find((x) => head.every((h, i) => x[0][i] === h)); if (!t) throw new Error(`RULES.md 里没有「${head.join(' | ')}」这张表`); return t.slice(2); };
export const LIST = { components: table('Component', 'Look'), tables: table('Layout', 'When'), diagrams: table('Relationship', 'Diagram'), signs: table('Sign', 'It means'), lights: table('Colour', 'Word'), mains: table('Kind of page', 'Main structure'), steps: (md.match(/Use these steps: ([\d, ]+)\./) || [])[1].split(', ').map((n) => [n]) };
/** 每一行都要有中文，中文也不能多出来 */
export const missing = () => {
  const out = [], same = (what, names, zh) => { for (const n of names) if (!Object.hasOwn(zh, n)) out.push(`${what}「${n}」没有中文，写进 design/system/words.mjs`); for (const n of Object.keys(zh)) if (!names.includes(n)) out.push(`${what}「${n}」在 RULES.md 里已经没有，从 design/system/words.mjs 删掉`); };
  for (const k of ['colors', 'type', 'spaces', 'widths', 'corners', 'shadows']) same(k, R[k].map((x) => x.name), ZH[k]);
  same('sample', R.type.map((x) => x.name), ZH.sample); same('pen', Object.keys(R.pen), ZH.pen); same('steps', LIST.steps.map((r) => r[0]), ZH.steps); same('components', LIST.components.map((r) => r[0]), ZH.components); same('tables', LIST.tables.map((r) => r[0]), ZH.tables); same('diagrams', LIST.diagrams.map((r) => r[1]), ZH.diagrams); same('signs', LIST.signs.map((r) => r[0]), ZH.signs); same('lights', LIST.lights.map((r) => r[0]), ZH.lights); same('mains', LIST.mains.map((r) => r[0]), ZH.mains);
  return out;
};

/* ---- tokens.json ---- */
const num = (v) => (/^[\d.]+$/.test(v) ? +v : v);
/** 这个颜色当字用时，在各种底上最低的对比度：算出来的，不手写 */
const reads = (name) => { const at = (k) => contrast.filter((c) => c[0] === k && c[1] === name), low = (k) => Math.min(...at(k).map((c) => c[3])).toFixed(1); return at('light').length ? `。对比度：浅色 ${low('light')}，深色 ${low('dark')}，算的是最难读的那种底（${at('light').map((c) => c[2]).join('、')}）` : ''; };
const phone = (t) => (t.computer === t.phone ? '电脑和手机一样' : `手机 ${t.phone}`);
export const tokens = () => {
  const style = (t, m) => ({ name: t.name + (m ? '-phone' : ''), fontSize: m ? t.phone : t.computer, lineHeight: num(t.height), fontWeight: num(t.weight), sample: ZH.sample[t.name], usage: m ? `手机上的 ${t.name}。页面里不单独写，写 ${t.name} 会自己变。` : `${ZH.type[t.name]}。${phone(t)}。` });
  const group = (name, names) => ({ name, family: 'sans', styles: R.type.filter((t) => names.includes(t.name)).flatMap((t) => [style(t), ...(t.computer === t.phone ? [] : [style(t, true)])]) }), head = ['display', 'title', 'section', 'heading'], cap = R.type.find((t) => t.name === 'caption');
  const list = (rows, zh, name = (r) => r.name, more = () => '') => rows.map((r) => ({ name: name(r), value: r.value || r.computer, usage: zh[r.name] + more(r) + '。' }));
  return {
    name: 'Yokoten', version: 1, meta: { source: 'web/design/RULES.md，由 web/design/system.mjs 生成。不要在这里改数值，网站不会跟着变。' },
    color: { themes: [{ id: 'light', name: '浅色' }, { id: 'dark', name: '深色' }], tokens: R.colors.map((c) => ({ name: c.name, value: { light: c.light, dark: c.dark }, usage: `${ZH.colors[c.name]}${reads(c.name)}。${c.name.startsWith('pic-') ? '只给练习页的两张画用。' : ''}` })) },
    type: {
      fonts: [['Sans', 400], ['Sans', 500], ['Sans', 600], ['Mono', 400], ['Mono', 500]].map(([n, w]) => ({ family: `IBM Plex ${n}`, file: `fonts/ibm-plex-${n.toLowerCase()}-${w}.woff2`, weight: String(w) })), families: { sans: FONT.sans, mono: FONT.mono },
      groups: [group('标题', head), group('正文', R.type.map((t) => t.name).filter((n) => !head.includes(n))), { name: '数字和代码', family: 'mono', styles: [['mono-code', 400, 'test_export_monthly_total', '行内代码和代码块。就是 caption 那一档，换成等宽。'], ['mono-count', 500, '1 / 10', '第几题（用 small 的字号）、录音的时间（用 body 的字号）。这里只看字的样子。']].map(([name, fontWeight, sample, usage]) => ({ name, fontSize: cap.computer, lineHeight: num(cap.height), fontWeight, sample, usage })) }],
    },
    spacing: { note: '一格 4px，只用这些档。手机上会变的几个，手机值写在说明里。', tokens: [...LIST.steps.map(([n]) => ({ name: 'step-' + n, value: n + 'px', usage: ZH.steps[n] + '。' })), ...list(R.spaces, ZH.spaces, undefined, (s) => `。${phone(s)}`)] },
    width: { note: '页面骨架的宽和高。', tokens: list(R.widths, ZH.widths) },
    radius: { tokens: list(R.corners, ZH.corners, (c) => 'corner-' + c.name) },
    shadow: { note: '只有浮起来的东西有影子。卡片靠细边，不用影子。', tokens: R.shadows.map((s) => ({ name: 'shadow-' + s.name, value: { light: s.light, dark: s.dark }, usage: ZH.shadows[s.name] + '。' })) },
    drawing: { note: '画图用的数，单位是像素。每张图都从这里拿。', tokens: Object.entries(R.pen).map(([k, v]) => ({ name: 'draw-' + k, value: v + 'px', usage: ZH.pen[k] + '。' })) },
    breakpoint: { note: '只在这三个宽度换版面。', tokens: [['phone', '小于它：手机的字号和间距，一栏'], ['menu', '小于它：左边菜单收进按钮'], ['toc', '小于它：右边目录变成正文上面的一行']].map(([k, usage]) => ({ name: 'below-' + k, value: BREAK[k] + 'px', usage: usage + '。' })) },
  };
};
/** 页面打开时会把 tokens.json 变成这些 CSS 名字。只给测试和自己先看一眼用，不写进输出 */
export const tokensCss = (t) => {
  const v = (l, f) => l.map((x) => `--${x.name}:${f(x)};`).join(''), th = (k) => v(t.color.tokens, (x) => x.value[k]) + v(t.shadow.tokens, (x) => x.value[k]), all = [t.spacing, t.width, t.radius, t.drawing, t.breakpoint].flatMap((f) => f.tokens);
  return `:root,[data-theme="light"]{${th('light')}}[data-theme="dark"]{${th('dark')}}:root{${v(all, (x) => x.value)}--font-sans:${t.type.families.sans};--font-mono:${t.type.families.mono}}${t.type.groups.flatMap((g) => g.styles.map((s) => `.${s.name}{font-family:var(--font-${g.family});font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight}}`)).join('')}${t.type.fonts.map((f) => `@font-face{font-family:"${f.family}";font-weight:${f.weight};src:url("../../${f.file}") format("woff2")}`).join('')}`;
};

/* ---- bundle.css：从真的样式表里剪出预览用得到的 ---- */
const parse = (css) => { const out = []; let i = 0; const t = css.replace(/\/\*[\s\S]*?\*\//g, ''); while (true) { const a = t.indexOf('{', i); if (a < 0) return out; let d = 1, j = a + 1; while (d) { d += t[j] === '{' ? 1 : t[j] === '}' ? -1 : 0; j++; } const sel = t.slice(i, a).trim(), body = t.slice(a + 1, j - 1).trim(); out.push(sel.startsWith('@media') ? { media: sel, rules: parse(body) } : { sel, body }); i = j; } };
const split = (s) => { const out = ['']; let d = 0; for (const c of s) { d += '(['.includes(c) ? 1 : ')]'.includes(c) ? -1 : 0; if (c === ',' && !d) out.push(''); else out[out.length - 1] += c; } return out.map((x) => x.trim()); };
export const bundle = (htmls) => {
  const all = htmls.join('\n'), has = new Set([...all.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/))), ids = new Set([...all.matchAll(/\bid="([^"]*)"/g)].map((m) => m[1]));
  // 预览一定是中文、一定有脚本：这两个条件直接去掉，不靠 <html> 上写了什么
  const plain = (s) => s.replace(/^html\[lang="zh"\]\s+/, ':root ').replace(/^\.js\s+/, ':root ');
  const used = (s) => { const x = s.replace(/:(not|is)\([^)]*\)/g, ''); return !/^html\b|^\.skip|::backdrop|\[data-lb/.test(x) && [...x.matchAll(/\.([a-z_][\w-]*)/gi)].every((m) => has.has(m[1])) && [...x.matchAll(/#([\w-]+)/g)].every((m) => ids.has(m[1])); };
  // 鼠标停住、键盘选中，预览里要能一直显示，所以各加一个同样的类名
  const still = (s) => [s, ...(/:hover/.test(s) && has.has('is-hover') ? [s.replace(/:hover/g, '.is-hover')] : []), ...(s === ':focus-visible' ? ['.is-focus'] : [])];
  // 按窗口高度算的尺寸在预览里没有意义，框会越撑越高
  const body = (b) => b.split(/;(?![^(]*\))/).map((x) => x.trim()).filter((x) => x && !/\dvh\b/.test(x)).join('; ');
  const rule = (r, pre = '') => { const b = body(r.body), s = split(r.sel).map(plain).filter(used).flatMap(still).map((x) => (pre && x !== ':root' ? `${pre} ${x.replace(/^:root /, '')}` : pre || x)); return s.length && b ? `${s.join(', ')} { ${b}; }` : ''; };
  const css = parse(['site', 'chapters', 'quiz', 'state'].map((f) => file(`../src/styles/${f}.css`)).join('\n')), show = (rs, pre) => rs.map((r) => rule(r, pre)).filter(Boolean).join('\n');
  const screen = css.filter((b) => b.media && /max-width/.test(b.media)).sort((a, b) => width(b) - width(a)), motion = css.filter((b) => /reduced-motion/.test(b.media || ''));
  const small = [...R.type.map((t) => ['size-' + t.name, t.phone]), ...R.spaces.map((s) => [s.name, s.phone])].map(([k, v]) => `--${k}: ${v}`).join('; ');
  return `/* 从 web/src/styles/ 的真样式表剪出来的，由 web/design/system.mjs 生成，不要手改。颜色、间距、圆角、影子来自 tokens.json。 */
:root { color-scheme: light; ${R.type.map((t) => `--size-${t.name}: ${t.computer}`).join('; ')}; --sans: var(--font-sans); --mono: var(--font-mono); }
[data-theme="dark"] { color-scheme: dark; }
${show(css.filter((b) => !b.media))}

/* 只给这里的预览排位置用，网站上没有 */
${file('system/previews.css').trim()}

/* 窗口窄时 */
@media (max-width: ${BREAK.phone - 1}px) { :root { ${small}; } }
${screen.map((b) => [b, show(b.rules)]).filter(([, s]) => s).map(([b, s]) => `${b.media} {\n${s}\n}`).join('\n')}
${motion.map((b) => [b, show(b.rules)]).filter(([, s]) => s).map(([b, s]) => `${b.media} {\n${s}\n}`).join('\n')}

/* 同样的手机规则，再写一遍给 .at-phone：在宽的框里也能看到手机的样子 */
.at-phone { ${small}; }
${screen.map((b) => show(b.rules, '.at-phone')).filter(Boolean).join('\n')}
`;
};
const width = (b) => +b.media.match(/max-width:\s*(\d+)px/)[1];

/* ---- 文字 ---- */
const grid = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.join(' | ')} |`).join('\n'), code = (s) => '`' + s + '`';
export const readme = () => {
  const seen = (n) => (n ? '画好的：' + n : '还没画过');
  const t = {
    colors: grid(['名字', '浅色', '深色', '用在哪'], R.colors.filter((c) => !c.name.startsWith('pic-')).map((c) => [code(c.name), code(c.light), code(c.dark), ZH.colors[c.name]])),
    type: grid(['名字', '电脑', '手机', '行高', '字重', '用在哪'], R.type.map((x) => [code(x.name), x.computer, x.phone, x.height, x.weight, ZH.type[x.name]])),
    steps: LIST.steps.map((r) => r[0]).join('、'), spaces: grid(['间距', '电脑', '手机', '用在哪'], R.spaces.map((s) => [code(s.name), s.computer, s.phone, ZH.spaces[s.name]])),
    widths: grid(['骨架', '值', '用在哪'], R.widths.map((w) => [code(w.name), w.value, ZH.widths[w.name]])), corners: grid(['圆角', '值', '用在哪'], R.corners.map((c) => [code('corner-' + c.name), c.value, ZH.corners[c.name]])),
    shadows: grid(['影子', '浅色', '深色', '用在哪'], R.shadows.map((s) => [code('shadow-' + s.name), code(s.light), code(s.dark), ZH.shadows[s.name]])), components: grid(['组件', '样子', '看哪张预览'], LIST.components.map(([n]) => ZH.components[n])),
    tables: grid(['排法', '什么时候', '做什么'], LIST.tables.map(([n]) => [code(n), ...ZH.tables[n]])), diagrams: grid(['要说明什么', '用哪种图', '预览'], LIST.diagrams.map(([, d]) => [...ZH.diagrams[d].slice(0, 2), /^No drawing/.test(d) ? '—' : seen(ZH.diagrams[d][2])])),
    signs: grid(['记号', '什么意思', '字写在哪'], LIST.signs.map(([n]) => ZH.signs[n])), lights: grid(['颜色', '词', '什么情况：占一条就算', '旁边一定写'], LIST.lights.map(([n]) => ZH.lights[n])),
    mains: grid(['哪种页', '主结构', '读者先看到什么'], LIST.mains.map(([n]) => ZH.mains[n])),
    pen: grid(['画图的数', '值', '用在哪'], Object.entries(R.pen).map(([k, v]) => [code(k), v, ZH.pen[k]])),
  };
  return file('system/readme.md').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!t[k]) throw new Error(`readme.md 里的 {{${k}}} 没有对应的表`); return t[k]; });
};
/** components.md：# 组，## 名字 中文名 | 副标题，下面是说明 */
export const notes = () => { let group = ''; return file('system/components.md').replace(/<!--[\s\S]*?-->/g, '').split(/\n(?=#{1,2} )/).flatMap((b) => { const g = b.trim().match(/^# (.+)$/m); if (g) { group = g[1]; return []; } const m = b.trim().match(/^## (\w+) (.+?) \| (.+)\n([\s\S]+)$/); return m ? [{ name: m[1], zh: m[2], sub: m[3], group, text: m[4].trim() }] : []; }); };

export const build = async () => {
  const gap = missing(); if (gap.length) throw new Error(gap.join('\n'));
  const N = notes(), P = await previews(), out = {}, names = N.map((n) => n.name), extra = Object.keys(P).filter((n) => !names.includes(n)), bare = names.filter((n) => !P[n]); if (extra.length || bare.length) throw new Error(`说明和预览对不上：${[...extra, ...bare].join('、')}`);
  // 预览里点链接哪儿也不去；网站用的编号、搜索标记去掉，做题页和要用的编号留着
  const clean = (h) => h.replace(/ (href)="[^"]*"/g, ' href="#"').replace(/ data-(pagefind-[\w-]+|row|kind|skill|cat|lang-to|home|src|fsrs|k|due|new|to)(="[^"]*")?(?=[\s>])/g, '').replace(/\u200b/g, '').trim();
  for (const { name, zh, sub, group, text } of N) {
    const p = P[name]; out[`components/${name}/README.md`] = `# ${zh}\n\n${text}\n`;
    out[`components/${name}/preview.html`] = `<!-- @dsCard group="${group}" height=${p.h}${p.w ? ` width=${p.w}` : ''} subtitle="${zh}：${sub}" -->\n<!doctype html>\n<html lang="zh">\n<head><meta charset="utf-8"><title>${zh}</title></head>\n<body>\n${clean(p.html)}\n${p.js ? `<script>${p.js}</script>\n` : ''}</body>\n</html>\n`;
  }
  out['components/bundle.css'] = bundle([...Object.entries(out).filter(([f]) => f.endsWith('.html')).map(([, h]) => h), ...Object.values(P).map((p) => (p.also ? `class="${p.also}"` : ''))]);
  out['components/Cover/preview.html'] = file('system/cover.html'); out['tokens.json'] = JSON.stringify(tokens(), null, 1) + '\n'; out['README.md'] = readme();
  out['assets/Wordmark/README.md'] = '# 名字\n\n现在只有文字：**Yokoten**，IBM Plex Sans 600，用 `ink`，第一个字母大写，字距 0。\n\n- 标志还没定，这里不放图。没有维护者点头，不要自己画一个，也不要拿网页图标当标志用。\n- 名字不换颜色，不放在蓝底上，不加描边。\n';
  out['assets/Licences/README.md'] = '# 许可\n\n字体是 IBM Plex Sans 和 IBM Plex Mono，许可是 SIL Open Font License 1.1，全文在同一个文件夹。转走字体文件时，许可要一起带走。\n'; out['assets/Licences/LICENSE-IBM-Plex.txt'] = file('../static/fonts/LICENSE-IBM-Plex.txt');
  for (const f of tokens().type.fonts) out[f.file] = fs.readFileSync(path.join(HERE, '../static', f.file));
  const at = new Date().toISOString().replace(/\.\d+Z/, 'Z'), folder = (name) => [name, { name, tile: 'm', order: [], files: {} }];
  out['design-system.json'] = JSON.stringify({ v: 3, layout: 'files', createdOnFiles: { v: 1, at }, title: TITLE, namespace: NAMESPACE, libraries: [], sections: {}, groups: ['Wordmark', 'Licences'], assetGroups: Object.fromEntries(['Wordmark', 'Licences'].map(folder)), blobs: {}, docs: { readme: 'project/README.md', sections: [] }, lastChange: { by: 'Claude', at, via: 'web/design/system.mjs', note: '草稿：从 RULES.md 生成，等维护者点头。' } }, null, 1) + '\n';
  return out;
};
if (process.argv[1] === import.meta.filename) {
  const dir = process.argv[2]; if (!dir) { console.log('用法：node design/system.mjs 输出文件夹'); process.exit(1); }
  const out = await build(); for (const [f, body] of Object.entries(out)) { const to = path.join(dir, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, body); }
  console.log(`${Object.keys(out).length} 个文件，${Math.round(Object.values(out).reduce((a, b) => a + b.length, 0) / 1024)} KB → ${path.resolve(dir)}`); process.exit(0);
}
