// 中文的设计规范（design/system/）跟不跟得上 RULES.md：多一行、少一行、数字不一样，都不过。再查做出来的那套文件自己对不对
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { build, bundle, LIST, md, missing, notes, R, readme, tokens, tokensCss } from '../design/system.mjs'; import * as ZH from '../design/system/words.mjs';
const css = ['site', 'chapters', 'quiz', 'state', 'tokens'].map((f) => fs.readFileSync(path.join(import.meta.dirname, `../src/styles/${f}.css`), 'utf8')).join('\n');
/** 一段话里的数字，色号不算 */
const nums = (s) => new Set((s.replace(/#[0-9a-f]{6,8}\b|5 Whys/gi, '').match(/\d+(?:\.\d+)?/g) || []).map(Number));
const diff = (a, b) => [...a].filter((x) => !b.has(x));
const same = (what, en, zh) => { const e = nums(en), z = nums(zh); assert.deepEqual([diff(e, z), diff(z, e)], [[], []], `${what}：前一组是 RULES.md 有、中文没有的数，后一组是中文多出来的数`); };
const out = await build();

test('RULES.md 的每一行都有中文，中文也没有多出来的', () => {
  assert.deepEqual(missing(), []);
  // 自己抓不抓得到：每一类各藏起一行试
  for (const k of ['colors', 'type', 'components', 'tables', 'diagrams', 'corners', 'pen', 'signs', 'lights', 'mains']) { const key = Object.keys(ZH[k])[0], old = ZH[k][key]; delete ZH[k][key]; assert.match(missing().join(), new RegExp(`「${key.replace(/[()]/g, '\\$&')}」没有中文`), k); ZH[k][key] = old; ZH[k].nope = '多的'; assert.match(missing().join(), /「nope」在 RULES.md 里已经没有/); delete ZH[k].nope; }
});
test('一行里的数字和 RULES.md 一样', () => {
  for (const [name, look] of LIST.components) same(name, look, ZH.components[name][1]);
  for (const [name, when, what] of LIST.tables) same(name, when + what, ZH.tables[name].join(' '));
  for (const k of ['colors', 'type', 'spaces', 'widths', 'corners', 'shadows']) for (const x of R[k]) same(`${k} ${x.name}`, x.use, ZH[k][x.name]);
});
test('第 1 到第 11 节，每一节的数字和 RULES.md 同一节一样', () => {
  const parts = (s) => Object.fromEntries(s.split(/\n(?=## )/).flatMap((b) => { const m = b.match(/^## (\d+)\. .*\n([\s\S]*)$/); return m ? [[m[1], m[2].replace(/^\d+\. /gm, '')]] : []; })), en = parts(md), zh = parts(readme());
  assert.deepEqual(Object.keys(zh), Object.keys(en)); for (const n of Object.keys(en)) same(`第 ${n} 节`, en[n], zh[n]);
  const items = (s) => (s.match(/^\d+\. /gm) || []).length, raw = (s) => Object.fromEntries(s.split(/\n(?=## )/).flatMap((b) => { const m = b.match(/^## (\d+)\./); return m ? [[m[1], items(b)]] : []; })); assert.deepEqual(raw(readme()), raw(md), '编了号的条数不一样');
});
test('组件说明里的数字，在 RULES.md 或样式表里都有；提到的预览都在', () => {
  const known = new Set([...nums(md), ...nums(css), 0, 5]); for (const n of notes()) assert.deepEqual(diff(nums(n.text.replace(/5 Whys|8D|图 \d/g, '')), known), [], n.name);
  const names = notes().map((n) => n.name); for (const [k, v] of Object.entries(ZH.components)) assert.ok(names.includes(v[2]), `${k} → ${v[2]}`); for (const v of Object.values(ZH.diagrams)) assert.ok(!v[2] || names.includes(v[2]), v[2]);
});
test('tokens.json：数值就是 RULES.md 的，名字不重复，都有说明', () => {
  const t = JSON.parse(out['tokens.json']); assert.deepEqual(t.color.tokens.map((x) => [x.name, x.value.light, x.value.dark]), R.colors.map((c) => [c.name, c.light, c.dark]));
  for (const s of R.type) { const all = t.type.groups.flatMap((g) => g.styles), a = all.find((x) => x.name === s.name), b = all.find((x) => x.name === s.name + '-phone'); assert.equal(a.fontSize, s.computer); assert.equal((b || a).fontSize, s.phone); }
  const flat = Object.entries(t).filter(([k, v]) => k !== 'type' && v.tokens).flatMap(([, v]) => v.tokens); assert.equal(new Set(flat.map((x) => x.name)).size, flat.length); for (const x of flat) { assert.match(x.name, /^[A-Za-z0-9][\w.-]{0,63}$/); assert.ok(x.usage && !/undefined/.test(x.usage), x.name); }
});
test('预览和样式：没有外站的东西，用到的名字都有值，按窗口高度算的尺寸都去掉了', () => {
  const sheet = out['components/bundle.css'], all = Object.entries(out).filter(([f]) => f.endsWith('preview.html')), has = new Set([...(tokensCss(tokens()) + sheet).matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  // quiz.css 里的 --focus 站上也没有值，是那边要改的
  for (const [f, h] of [['bundle.css', sheet], ...all]) { assert.deepEqual([...new Set([...h.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))].filter((v) => !has.has(v) && v !== '--focus'), [], f); assert.doesNotMatch(h, /https?:\/\/|url\(|@import|himari|\d+vh\b/i, f); }
  assert.equal(all.length, notes().length + 1); for (const [f, h] of all) { const m = h.match(/^<!-- @dsCard (?:group="[^"]+" )?height=(\d+)(?: width=\d+)?(?: subtitle="[^"]+")? -->\n/); assert.ok(m && +m[1] >= 40 && +m[1] <= 4000, f); assert.ok(h.length < 200_000, f); assert.doesNotMatch(h, /<(iframe|object|embed|noscript|img)\b/, f); }
  assert.match(bundle(['<p class="btn main is-hover">']), /\.btn\.main:hover, \.btn\.main\.is-hover/);
});
test('README 说实话：是第一版，没有说谁审过', () => { const t = out['README.md']; assert.match(t, /第一版，2026-12-26/); assert.match(t, /还没有在真的浏览器和手机上看过/); assert.doesNotMatch(t, /已经?审过|评审通过|\{\{/); });
