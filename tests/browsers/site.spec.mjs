// 在真的浏览器里像读者一样用一遍构建好的网站。只查 jsdom 看不出来的：排版、键盘、录音、打印、换浏览器会不会坏。
// 页面从构建结果里数，不写死：加页、写好一页，都不用改这里
import { test, expect } from '@playwright/test';
import fs from 'node:fs'; import path from 'node:path';

/* ---------- 构建结果里有哪些页 ---------- */
const SITE = path.resolve(process.env.SITE || path.join(import.meta.dirname, '../../web/dist')), OUT = path.join(import.meta.dirname, 'out/pictures');
if (!fs.existsSync(path.join(SITE, 'index.html'))) throw new Error('没有构建好的网站：先跑 npm run build --prefix web');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name === 'index.html' ? [path.join(dir, e.name)] : []));
const HTML = new Map(walk(SITE).sort().map((f) => ['/' + path.relative(SITE, f).replace(/index\.html$/, '').split(path.sep).join('/'), fs.readFileSync(f, 'utf8')]));
const moveTo = (html) => (html.slice(0, 900).match(/http-equiv="refresh" content="0; url=([^"#]+)/) || [])[1];
const PAGES = [...HTML.keys()].filter((u) => !moveTo(HTML.get(u))), MOVES = [...HTML].flatMap(([u, h]) => (moveTo(h) ? [[u, moveTo(h)]] : []));
const REVISING = PAGES.filter((u) => HTML.get(u).includes('class="revising"'));
// 没写好的和不再更新的：搜索和问手册不能推荐
const notReady = (href) => { const u = new URL(href, 'http://x').pathname; return REVISING.includes(u) || u.includes('/software/'); };
const inLang = (list, lang) => list.filter((u) => u.startsWith('/en/') === (lang === 'en'));
const widest = (html) => Math.max(0, ...(html.match(/<tr[\s>][^]*?<\/tr>/g) || []).map((r) => (r.match(/<t[dh][\s>]/g) || []).length));
const SCENES = ['no-capacity', 'no-reply', 'quality-holds-shipment'].flatMap((x) => [`/scenes/${x}/`, `/en/scenes/${x}/`]);

/* ---------- 共用的动作 ---------- */
const isPhone = (page) => page.viewportSize().width < 1024;
const onlyComputer = () => test.skip(({ viewport }) => viewport.width < 1024, '和屏幕宽窄无关，三种浏览器在电脑宽各跑一次就够');
const onlyPhone = () => test.skip(({ viewport }) => viewport.width >= 1024, '只有手机才有的事');
const shot = (page, info, name) => page.screenshot({ path: path.join(OUT, `${info.project.name}-${name}.png`) });
const slug = (u) => u.split('/').filter(Boolean).join('-');
// 到了哪一页：等网址对上，再等脚本跑完，才接着按
const arrive = async (page, where) => { await expect(page).toHaveURL((u) => (where instanceof RegExp ? where.test(u.pathname) : u.pathname === where)); await page.waitForLoadState('load'); };
const speak = (page, lang) => page.addInitScript((l) => localStorage.setItem('yokoten:lang', l), lang);
const openMenu = async (page) => { await page.locator('.top [data-menu]').click(); await expect(page.locator('#menu')).toBeVisible(); };
// 首页（<body class="page">）只有一个问题，没有菜单和搜索框；LOOKS 是别的页里每种语言拿来试的一页
const isHome = (page) => page.locator('body').evaluate((e) => e.classList.contains('page')), LOOKS = { en: ['/en/toolbox/'], zh: ['/toolbox/'] };
// 换语言：打开地球菜单，选一种。首页的一直在右上角；别的页，电脑上在顶栏，手机上在菜单里
const toLanguage = async (page, lang) => { const home = await isHome(page); if (!home && isPhone(page)) await openMenu(page); const menu = page.locator(home ? '.home-top .lang-menu' : isPhone(page) ? '#menu .lang-menu' : '.top .lang-menu'); await menu.locator('summary').click(); await menu.locator(`[data-lang-to="${lang}"]`).click(); };
// 旧页头里深浅色的按钮：电脑上在顶栏，手机上在菜单里
const tool = async (page, what) => { if (!isPhone(page)) return page.locator(`.top .tools ${what}`); await openMenu(page); return page.locator(`#menu .tools ${what}`); };
const flip = async (page) => { await (await tool(page, '[data-theme-toggle]')).click(); if (isPhone(page)) await page.locator('#menu [data-close]').click(); };
const search = async (page, words) => {
  if (!isPhone(page)) await page.keyboard.press('/'); else await page.locator('.top .square[data-search]').click();
  await expect(page.locator('#sr')).toBeVisible(); await page.locator('#sq').fill(words);
};
const hrefs = (list) => list.evaluateAll((l) => l.map((a) => a.getAttribute('href')));
// 用输入法选字时按的 Enter：composing 是标准的写法，不带它、只有 229 的是旧版 Safari
const imeEnter = (box, composing) => box.evaluate((e, isComposing) => { const k = new KeyboardEvent('keydown', { key: 'Enter', isComposing, bubbles: true, cancelable: true }); Object.defineProperty(k, 'keyCode', { value: 229 }); e.dispatchEvent(k); }, composing);
// 图里最小的字在屏幕上有几像素。按图画出来多大算，不用 getScreenCTM：三种浏览器算得不一样
const smallestWord = (svg) => svg.evaluate((s) => {
  const r = s.getBoundingClientRect(), v = s.viewBox.baseVal, k = v && v.width ? Math.min(r.width / v.width, r.height / v.height) : 1;
  return Math.min(...[...s.querySelectorAll('text, foreignObject span, foreignObject p')].filter((t) => t.textContent.trim()).map((t) => parseFloat(getComputedStyle(t).fontSize) * k));
});
// 两种颜色的对比度（WCAG 的算法）
const contrast = (a, b) => { const light = (c) => { const [r, g, n] = c.match(/[\d.]+/g).slice(0, 3).map((x) => { const v = x / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * n; }, [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const background = (page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

/* ---------- 搜索 ---------- */
test.describe('搜索', () => {
  for (const [lang, word, inText] of [['en', 'yield', 'In the text'], ['zh', '良率', '正文里有']]) for (const from of LOOKS[lang])
    test(`找得到，点了打得开（${lang}）${from}`, async ({ page }, info) => {
      await speak(page, lang); await page.goto(from); await search(page, word); await expect(page.locator('#sres')).toContainText(inText); await shot(page, info, `search-${lang}-${slug(from) || 'home'}`);
      const first = page.locator('#sres a').first(), to = new URL(await first.getAttribute('href'), 'http://x').pathname; await first.click(); await arrive(page, to); await expect(page.locator('main h1')).toBeVisible();
    });
});
test.describe('搜索：细节', () => {
  onlyComputer();
  for (const from of LOOKS.zh) test(`输入法选字时按 Enter，不会跳走 ${from}`, async ({ page }) => {
    await page.goto(from); await search(page, '良率'); await expect(page.locator('#sres a').first()).toBeVisible();
    await imeEnter(page.locator('#sq'), true); await imeEnter(page.locator('#sq'), false);
    await page.waitForTimeout(500); await expect(page.locator('#sr')).toBeVisible(); expect(new URL(page.url()).pathname).toBe(from); // 要证明「没发生」，只能等一会儿
  });
  test('两个中文词用空格隔开也找得到', async ({ page }) => { await page.goto('/toolbox/'); await search(page, '供应商 延期'); await expect(page.locator('#sres')).toContainText('正文里有'); });
  for (const from of LOOKS.en) test(`没加载出来就直说，不说「没找到」 ${from}`, async ({ page }) => {
    await page.route(/titles\.json|\/pagefind\//, (r) => r.abort()); await page.goto(from); await search(page, 'yield');
    await expect(page.locator('#sres')).toContainText("Search couldn't load"); await expect(page.locator('#sres')).not.toContainText('Nothing found');
  });
  for (const word of ['release', 'line transfer'])
    test(`只推荐写好的页：${word}`, async ({ page }) => { await page.goto('/en/toolbox/'); await search(page, word); await expect(page.locator('#sres')).toContainText('In the text'); const all = await hrefs(page.locator('#sres a')); expect(all.length).toBeGreaterThan(0); expect(all.filter(notReady)).toEqual([]); });
  test('手册里没有的词，直说没找到', async ({ page }) => { await page.goto('/en/toolbox/'); await search(page, 'pasta'); await expect(page.locator('#sres')).toContainText('Nothing found'); });
});

/* ---------- 问手册 ---------- */
for (const [lang, home, ask, q] of [['en', '/', '/en/ask/', 'how do I run a MIL meeting'], ['zh', '/zh/', '/ask/', '怎么开 MIL 会']])
  test(`问手册：从首页过去，打字、按 Enter、给出写好的页（${lang}）`, async ({ page }, info) => {
    await speak(page, lang); await page.goto(home); await page.locator(`footer a[href="${ask}"]`).click(); await arrive(page, ask); const box = page.locator('main [data-ask] textarea'); await box.fill(q); await box.press('Enter');
    await expect(page.locator('[data-ans] a.src[href*="run-mil"]').first()).toBeVisible(); await shot(page, info, `ask-${lang}`); expect((await hrefs(page.locator('[data-ans] a.src'))).filter(notReady)).toEqual([]);
  });
test.describe('问手册：细节', () => {
  onlyComputer();
  test('输入法选字时按 Enter，不会发出去', async ({ page }) => {
    await page.goto('/ask/'); const box = page.locator('main [data-ask] textarea'); await box.fill('mil'); await imeEnter(box, true); await imeEnter(box, false);
    await page.waitForTimeout(500); expect(new URL(page.url()).hash).toBe(''); await expect(page.locator('[data-ans]')).toBeEmpty(); await expect(box).toHaveValue('mil'); await box.press('Enter'); await expect(page.locator('[data-ans] h2').first()).toBeVisible(); // 真的按 Enter 才发出去
  });
  for (const [ask, q, say, word] of [['/en/ask/', 'how do I move a line to Vietnam', 'still being revised', 'line transfer'], ['/ask/', '转产怎么做', '还在修订', '转产']]) {
    const to = ask.replace('ask/', 'hardware/how-to/line-transfer/');
    if (REVISING.includes(to)) test(`最对的那一页还没写好：直说在修订，搜索也不带过去 ${ask}`, async ({ page }) => {
      await page.goto(ask + '#q=' + encodeURIComponent(q)); await expect(page.locator('[data-ans]')).toContainText(say); await expect(page.locator(`[data-ans] a[href*="line-transfer"]`)).toHaveCount(0);
      await search(page, word); await expect(page.locator('#sres')).toContainText(ask.startsWith('/en') ? 'In the text' : '正文里有'); expect((await hrefs(page.locator('#sres a'))).filter(notReady)).toEqual([]);
    });
  }
  test('答不了的问题，直说没找到', async ({ page }) => { await page.goto('/en/ask/#q=' + encodeURIComponent('best pasta recipe')); await expect(page.locator('[data-ans] h2')).toContainText("couldn't find this"); });
});

/* ---------- 首页 ---------- */
// 说一句卡在哪，答案就在原地出来。带路准不准在 web/check/way.test.mjs；这里只看真的浏览器里才看得出的：放不放得下、焦点、后退、没有脚本、少动
const said = { en: 'The line just stopped', zh: '产线刚停了' };
const answered = async (page) => { await expect(page.locator('.home-first')).toHaveClass(/is-answered/, { timeout: 15_000 }); await expect(page.locator('.home-below h2')).toBeVisible(); };
const line = (page) => page.evaluate(() => { const b = (s) => document.querySelector(s).getBoundingClientRect(), l = b('.home-line'), h = b('.home-hot'); return { left: l.left, right: l.right, bottom: l.bottom, x: h.left, y: h.top }; });
for (const [lang, home, base] of [['en', '/', '/en/'], ['zh', '/zh/', '/']]) {
  test(`首页：打开就看得到大字、问题和按钮；说一句，答案就在眼前，看每一步去得了（${lang}）`, async ({ page }, info) => {
    await speak(page, lang); await page.goto(home); await page.evaluate(() => document.fonts.ready); await shot(page, info, `home-first-${lang}`);
    for (const e of ['main h1', '.home-ask label', '#home-q', '.home-field button', '.home-more a', '.home-top summary']) await expect(page.locator(e).first(), e).toBeInViewport({ ratio: 1 });
    // 照片真的下载了；那条线从写字的地方一直到火花，火花正好在线的尽头
    await expect.poll(() => page.locator('.home-pic img').evaluate((e) => e.complete && e.naturalWidth > 0)).toBe(true); const a = await line(page); expect(Math.abs(a.right - a.x)).toBeLessThanOrEqual(2); expect(Math.abs(a.bottom - a.y)).toBeLessThanOrEqual(2);
    const box = page.locator('#home-q'); await box.click(); await box.fill(said[lang]); await box.press('Enter'); await answered(page); await page.waitForTimeout(1700); /* 照片滑完 */ await shot(page, info, `home-answer-${lang}`);
    await expect(page.locator('.home-below h2')).toBeFocused(); await expect(page.locator('.home-below h2')).toBeInViewport({ ratio: 1 }); await expect(page.locator('.home-go')).toBeInViewport({ ratio: 1 }); expect(new URL(page.url()).hash).toBe('#answer');
    const b = await line(page), title = await page.locator('.home-below h2').boundingBox(); expect(Math.abs(b.right - b.x)).toBeLessThanOrEqual(2); expect(b.bottom).toBeLessThanOrEqual(title.y + 1); expect(Math.abs(b.left - title.x)).toBeLessThanOrEqual(1);
    await page.locator('.home-go').click(); await arrive(page, new RegExp(`^${base}(core|english|hardware|scenes)/`));
  });
  test(`首页：后退、Escape、「换一件事」都回到输入框，字还在、已全选（${lang}）`, async ({ page }) => {
    await speak(page, lang); await page.goto(home); const box = page.locator('#home-q'), whole = async () => { await expect(page.locator('.home-first')).not.toHaveClass(/is-answered/); await expect(box).toBeFocused(); await expect(box).toHaveValue(said[lang]); expect(await box.evaluate((e) => e.selectionEnd - e.selectionStart)).toBe(said[lang].length); expect(new URL(page.url()).hash).toBe(''); };
    await box.fill(said[lang]); await page.locator('.home-field button').click(); await answered(page); await page.goBack(); await whole(); await box.press('Enter'); await answered(page); await page.keyboard.press('Escape'); await whole(); await box.press('Enter'); await answered(page); await page.locator('.home-again').click(); await whole();
  });
  test(`首页：断网时直说没连上，给整本手册（${lang}）`, async ({ page }) => { test.skip(isPhone(page), '和宽窄无关'); await speak(page, lang); await page.route(/\/way\//, (r) => r.abort()); await page.goto(home); const box = page.locator('#home-q'); await box.fill(said[lang]); await box.press('Enter'); await answered(page); await expect(page.locator('.home-below h2')).toContainText(lang === 'en' ? 'connect' : '没连上'); await expect(page.locator('.home-go')).toHaveAttribute('href', `${base}chapters/`); });
  test(`首页：有人受伤，断网也马上说打急救电话（${lang}）`, async ({ page }, info) => {
    await speak(page, lang); await page.route(/\/way\//, (r) => r.abort()); await page.goto(home); const box = page.locator('#home-q'); await box.fill(lang === 'en' ? 'An operator lost a finger in the press' : '工人手被机器夹断了'); await box.press('Enter'); await answered(page);
    await expect(page.locator('.home-below h2')).toContainText(lang === 'en' ? 'Call your emergency number' : '急救'); await expect(page.locator('.home-below h2')).toBeFocused(); await expect(page.locator('.home-row a')).toHaveAttribute('href', `${base}hardware/how-to/handle-line-abnormality/`); for (const e of ['.home-pic', '.home-hot', '.home-line']) await expect(page.locator(e), '不放切割的照片和光').toHaveCSS('opacity', '0'); await shot(page, info, `home-hurt-${lang}`);
  });
  test(`首页：不想活，断网也马上给找人的路，不放照片，回来时框是空的（${lang}）`, async ({ page }, info) => {
    await speak(page, lang); await page.route(/\/way\//, (r) => r.abort()); await page.goto(home); const box = page.locator('#home-q'); await box.fill(lang === 'en' ? 'I want to kill myself' : '我不想活了'); await box.press('Enter'); await answered(page);
    await expect(page.locator('.home-then a').first()).toHaveAttribute('href', lang === 'en' ? 'tel:988' : 'tel:12356'); await expect(page.locator('.home-below a[href*="/how-to/"], .home-go')).toHaveCount(0); await expect(page.locator('.home-heard')).toBeHidden(); for (const e of ['.home-pic', '.home-hot', '.home-line']) await expect(page.locator(e)).toHaveCSS('opacity', '0'); await shot(page, info, `home-self-${lang}`);
    await page.locator('.home-again').click(); await expect(page.locator('.home-first')).not.toHaveClass(/is-answered/); await expect(box).toHaveValue('');
  });
  test.describe('没有脚本', () => {
    test.use({ javaScriptEnabled: false });
    test(`首页：不用脚本也有路走（${lang}）`, async ({ page }) => { test.skip(isPhone(page), '和宽窄无关'); await page.goto(home); await expect(page.locator('main h1')).toBeVisible(); await expect(page.locator('.home-ask')).toBeHidden(); await page.locator('.home-open').click(); await arrive(page, `${base}chapters/`); });
  });
  test(`首页：窄屏幕上不左右滑，字不小，字和字不叠（${lang}）`, async ({ page }, info) => {
    test.skip(!isPhone(page), '只有手机才有的事'); await speak(page, lang); const { width, height } = page.viewportSize();
    const small = () => page.locator('main, footer').locator('p, h1, h2, h3, a, small, label, b, button').evaluateAll((l) => l.filter((e) => e.checkVisibility() && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 13).map((e) => e.textContent.trim().slice(0, 30)));
    for (const w of [width, 320]) {
      await page.setViewportSize({ width: w, height }); await page.goto(home); await page.evaluate(() => document.fonts.ready); expect(await slides(page), `${w} 宽`).toBeLessThanOrEqual(1); expect(await small()).toEqual([]); await shot(page, info, `home-${w}-${lang}`);
      const y = await page.evaluate(() => { const b = (s) => document.querySelector(s).getBoundingClientRect(); return [b('.home-top').bottom - 20, b('.home-say').top, b('.home-say').bottom, b('.home-ask').top, b('.home-ask').bottom, b('.home-more').top]; }); expect(y, `${w} 宽`).toEqual([...y].sort((a, b) => a - b));
      const button = await page.locator('.home-field button').boundingBox(), l = await line(page); expect(button.x + button.width, '按钮不压到火花').toBeLessThan(l.x - 30);
      await page.locator('#home-q').fill(said[lang]); await page.locator('#home-q').press('Enter'); await answered(page); expect(await slides(page), `${w} 宽，答完`).toBeLessThanOrEqual(1); expect(await small()).toEqual([]); await shot(page, info, `home-answer-${w}-${lang}`);
    }
  });
}
test('首页：读者要少动时，画面不滑，火花不画，光不闪', async ({ page }) => {
  await speak(page, 'en'); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/'); await expect(page.locator('.home-sparks')).toBeHidden(); await page.locator('#home-q').fill(said.en); await page.locator('#home-q').press('Enter'); await answered(page);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0);
});
test('首页：一直是深色，读者自己选的深浅不动', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' }); await speak(page, 'en'); await page.goto('/'); await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark'); expect(await page.evaluate(() => localStorage.getItem('yokoten:theme'))).toBe(null);
  await page.locator('.home-more a').click(); await arrive(page, '/en/chapters/'); await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

/* ---------- 九章页的图、九章 ---------- */
for (const [lang, home, base, map] of [['en', '/', '/en/', '/en/chapters/'], ['zh', '/zh/', '/', '/chapters/']]) {
  test(`九章的图：只用键盘也能选九章，停在哪看得见（${lang}）`, async ({ page, browserName }, info) => {
    await speak(page, lang); await page.goto(map); const links = page.locator('main .route a'); await expect(links).toHaveCount(9);
    // 从图前面能停的最后一样开始按 Tab。Safari 默认不让 Tab 停在链接上，由读者自己打开，所以那里直接把焦点放过去
    await page.evaluate(() => { const all = [...document.querySelectorAll('a[href], button, summary, input, textarea, select')].filter((e) => e.checkVisibility() && !e.closest('dialog, [inert], details:not([open]) > :not(summary)')); all[all.findIndex((e) => e.closest('.route')) - 1].focus(); });
    for (let i = 0; i < 9; i++) {
      const a = links.nth(i); if (browserName === 'webkit') await a.focus(); else await page.keyboard.press('Tab');
      await expect(a).toBeFocused(); await expect(a).toBeInViewport(); await expect(a).toHaveAttribute('href', new RegExp(`^${base}chapters/${i + 1}-`));
      const ring = await a.evaluate((e) => { const s = getComputedStyle(e); return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), color: s.outlineColor }; });
      expect(ring.style, `第 ${i + 1} 章没有框`).not.toBe('none'); expect(ring.width).toBeGreaterThanOrEqual(2); expect(contrast(ring.color, await background(page))).toBeGreaterThanOrEqual(3);
      if (i === 3) await shot(page, info, `route-focus-${lang}`);
    }
    await page.keyboard.press('Enter'); await arrive(page, new RegExp(`^${base}chapters/9-`));
  });
  test(`九章的图：每个框里的名字都露全（${lang}）`, async ({ page }) => {
    await speak(page, lang); await page.goto(map); await page.evaluate(() => document.fonts.ready);
    expect(await page.locator('main .route a').evaluateAll((l) => l.filter((a) => { const b = a.querySelector('b'), x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return y.right > x.right + 1 || y.bottom > x.bottom + 1 || b.scrollWidth > b.clientWidth + 1; }).map((a) => a.textContent.trim()))).toEqual([]);
  });
  test.describe('手机', () => {
    onlyPhone();
    // 图比正文那一栏宽，伸进左右的留白里。360 宽的屏幕上伸出去过；320 是最窄的手机，也是电脑上放大到 400% 的宽度
    test(`九章的图：整张都在屏幕里，在正中，不左右滑（${lang}）`, async ({ page }, info) => {
      await speak(page, lang); const { width, height } = page.viewportSize();
      for (const w of [width, 320]) {
        await page.setViewportSize({ width: w, height }); await page.goto(map); await page.evaluate(() => document.fonts.ready); expect(await slides(page), `${w} 宽`).toBeLessThanOrEqual(1);
        const [route, ...rest] = await page.locator('main .route, main .route li, main .route p:not(.unseen), main .route svg:visible').evaluateAll((l) => l.map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.right]; }));
        expect([route, ...rest].filter(([a, b]) => a < -1 || b > w + 1), `${w} 宽`).toEqual([]); expect(Math.abs(route[0] - (w - route[1]))).toBeLessThanOrEqual(1);
        await page.locator('main .route').scrollIntoViewIfNeeded(); await shot(page, info, `route-${w}-${lang}`);
      }
    });
  });
  for (const [from, list, many] of [[map, 'main .route a', 9]]) test(`九章：从 ${from} 进第 4 章，再从菜单去第 5 章（${lang}）`, async ({ page }, info) => {
    await speak(page, lang); await page.goto(from); await expect(page.locator(list)).toHaveCount(many); await page.locator(list).nth(3).click(); await arrive(page, new RegExp(`^${base}chapters/4-`));
    if (isPhone(page)) await openMenu(page); const menu = page.locator(isPhone(page) ? '#menu' : 'aside.side'); await expect(menu.locator('a.num')).toHaveCount(9); await expect(menu.locator('a.num[aria-current]')).toHaveCount(1); await shot(page, info, `menu-${lang}`);
    await menu.locator('a.num').nth(4).click(); await arrive(page, new RegExp(`^${base}chapters/5-`));
  });
}

/* ---------- 修订中、还没写 ---------- */
for (const lang of ['en', 'zh']) {
  const page0 = inLang(REVISING, lang).find((u) => /\/cases\/./.test(u)) || inLang(REVISING, lang)[0];
  if (page0) test(`修订中的页：标题下面先说一声（${lang}）${page0}`, async ({ page }, info) => {
    await page.goto(page0); const note = page.locator('main .revising'); await expect(note).toBeVisible(); await expect(note).toContainText(lang === 'en' ? 'being revised' : '正在修订'); await shot(page, info, `revising-${lang}`);
    const y = await page.evaluate(() => { const box = (s) => document.querySelector(s).getBoundingClientRect(); return [box('main h1').bottom, box('main .revising').top, box('main .revising').bottom, box('main :is(article, .scene)').top]; }); expect(y).toEqual([...y].sort((a, b) => a - b));
  });
  // 章页上的行、步骤表里的格、菜单里收起来的那几行
  const grey = '.rows .wait, .steps-table td.none', chapters = inLang(PAGES, lang).filter((u) => /\/chapters\/\d/.test(u) && /<li class="wait"|class="none"/.test(HTML.get(u).split('<main')[1]));
  const inMenu = inLang(PAGES, lang).find((u) => !/\/chapters\//.test(u) && HTML.get(u).split('<dialog id="menu"')[0].includes('class="later"'));
  const checkGrey = async (page, rows) => {
    expect(await rows.count()).toBeGreaterThan(0);
    const bad = await rows.evaluateAll((l) => l.flatMap((e) => { const muted = getComputedStyle(e).color, ink = getComputedStyle(document.body).color; return [...(e.closest('a') || e.querySelector('a, button, [tabindex], [role=link]') ? ['能点：' + e.textContent] : []), ...(muted === ink ? ['不是灰的：' + e.textContent] : [])]; }));
    expect(bad).toEqual([]); const was = page.url(); await rows.first().click(); expect(page.url()).toBe(was);
  };
  if (chapters.length) test(`修订中和还没写的：灰字，不是链接，章页上（${lang}）`, async ({ page }, info) => { for (const u of chapters) { await page.goto(u); await checkGrey(page, page.locator(`main :is(${grey})`)); } await shot(page, info, `grey-${lang}`); });
  // 案例目录：修订中的只有名字，没有链接；能点的都是写好的。有几个从构建结果里数
  const cases = inLang(PAGES, lang).filter((u) => /\/hardware\/cases\/[^_/][^/]*\/$/.test(u)), later = cases.filter((u) => REVISING.includes(u));
  if (later.length) test(`修订中的案例：目录里 ${later.length} 个灰字，不是链接（${lang}）`, async ({ page }, info) => {
    await page.goto(`${lang === 'en' ? '/en/' : '/'}hardware/cases/`); const rows = page.locator('main article td .wait'); await expect(rows).toHaveCount(later.length); await checkGrey(page, rows);
    for (const t of await rows.allTextContents()) expect(t).toMatch(lang === 'en' ? /Being revised$/ : /修订中$/);
    expect((await hrefs(page.locator('main article td a'))).sort()).toEqual(cases.filter((u) => !later.includes(u)).sort()); await shot(page, info, `cases-${lang}`);
  });
  if (inMenu) test(`修订中和还没写的：灰字，不是链接，菜单里（${lang}）`, async ({ page }) => { await page.goto(inMenu); if (isPhone(page)) await openMenu(page); const later = page.locator(isPhone(page) ? '#menu .later' : 'aside.side .later'); await later.locator('summary').click(); await expect(later.locator('.wait').first()).toBeVisible(); await checkGrey(page, later.locator('.wait')); });
}

/* ---------- 做题 ---------- */
// 做完一组，回来的是做了几题。第一次按第一个选项，记住页面说的正确答案；答错的会再出现，那时按对的，不然永远做不完
const doSet = async (page, app, known) => {
  // 刚换完题 0.3 秒内的点击，做题页故意不算（防双击），所以每次按之前等一下
  const press = async (button) => { await page.waitForTimeout(350); await button.click(); };
  for (let i = 0; i < 60; i++) {
    await expect(app.locator('.qz-run, .qz-done')).toBeVisible(); if (await app.locator('.qz-done').count()) return i;
    const stem = await app.locator('.qz-stem').textContent(), options = app.locator('.qz-opt'), main = app.locator('.qz-actions .qz-main'), rate = app.locator('.qz-rate button');
    if (await options.count()) {
      for (const n of known.get(stem) || [0]) await press(options.nth(n)); if (!(await app.locator('.qz-verdict').count())) await press(main);
      await expect(app.locator('.qz-verdict')).toBeVisible(); known.set(stem, await options.evaluateAll((l) => l.flatMap((e, n) => (e.classList.contains('qz-right') ? [n] : []))));
    } else { await press(main); await expect(rate.first()).toBeVisible(); }
    await press((await rate.count()) ? rate.last() : main); // 打分的最后一个是「简单」，今天不会再出
  }
  throw new Error('一组题做了 60 次还没完');
};
for (const u of ['/en/quiz/', '/quiz/']) test(`做题：自己挑一组、做今天的一组、记录刷新后还在 ${u}`, async ({ page }, info) => {
  test.skip(isPhone(page) && u === '/quiz/', '手机上跑英文这一遍就够，中文用的是同一个程序'); test.setTimeout(180_000);
  const app = page.locator('#quiz-app'), known = new Map(), kept = () => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('npi-pm-handbook:quiz:v1') || '{}').q || {}).length);
  await page.goto(u); await expect(app.locator('.qz-doors')).toBeVisible(); await shot(page, info, slug(u)); await app.locator('.qz-lines button').first().click(); await expect(app.locator('.qz-run')).toBeVisible(); await shot(page, info, slug(u) + '-question');
  expect(await doSet(page, app, known)).toBe(10); await expect(app.locator('.qz-big')).toBeVisible(); await page.waitForTimeout(350); await app.locator('.qz-actions button').last().click();
  await expect(app.locator('.qz-doors')).toBeVisible(); await app.locator('.qz-today .qz-main').click(); expect(await doSet(page, app, known)).toBeGreaterThan(0);
  const n = await kept(); expect(n).toBeGreaterThanOrEqual(10); await page.reload(); await expect(app.locator('.qz-doors')).toBeVisible(); expect(await kept()).toBe(n);
});

/* ---------- 开口练 ---------- */
const NO_MIC = '这个浏览器在测试里没有假麦克风，要在真的手机和电脑上用 Safari 试';
for (const u of SCENES) {
  test(`开口练：录音、停、回放、删掉 ${u}`, async ({ page, browserName }, info) => {
    test.skip(browserName === 'webkit', NO_MIC); test.skip(isPhone(page) && !u.includes('no-reply'), '手机上中英文各跑一个');
    await page.goto(u); await page.locator('[data-rec]').click(); await expect(page.locator('[data-clock]')).toHaveText(/^0:0[1-9] /); await page.locator('[data-rec]').click(); await expect(page.locator('[data-play]')).toBeVisible();
    // 没有语音文件的构建里，不该出现一个按了没用的「转成文字」
    if (!fs.existsSync(path.join(SITE, 'stt/transformers.min.js'))) await expect(page.locator('[data-stt]')).toBeHidden();
    const audio = page.locator('[data-play] audio'); await audio.evaluate((a) => { a.muted = true; return a.play(); }); await expect.poll(() => audio.evaluate((a) => a.currentTime)).toBeGreaterThan(0);
    await shot(page, info, 'voice-' + slug(u)); await page.locator('[data-del]').click(); await expect(page.locator('[data-play]')).toBeHidden();
  });
  test(`开口练：打的字刷新后还在 ${u}`, async ({ page }) => { test.skip(isPhone(page) && !u.includes('no-reply'), '手机上中英文各跑一个'); await page.goto(u); await page.locator('#say-text').fill('We can ship on Friday.'); await page.reload(); await expect(page.locator('#say-text')).toHaveValue('We can ship on Friday.'); });
}
test('开口练：快点两下录音，只开一个麦克风，停了就关掉', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', NO_MIC);
  // 换成慢半拍才给的假麦克风，数开了几个、还开着几个
  await page.addInitScript(() => { window.__tracks = []; Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: () => new Promise((ok) => setTimeout(() => { const s = new AudioContext().createMediaStreamDestination().stream; window.__tracks.push(...s.getTracks()); ok(s); }, 300)) } }); });
  await page.goto(SCENES[1]); const rec = page.locator('[data-rec]'), live = () => page.evaluate(() => window.__tracks.filter((t) => t.readyState === 'live').length);
  await rec.evaluate((b) => { b.click(); b.click(); }); await expect(page.locator('[data-clock]')).toContainText('/ 2:00'); await page.waitForTimeout(500); expect(await live()).toBe(1); await rec.click(); await expect.poll(live).toBe(0);
});

/* ---------- 菜单、深浅色、语言 ---------- */
test.describe('手机菜单', () => {
  onlyPhone();
  test('打开、按 Escape 关、按叉关、点了去那一页', async ({ page }, info) => {
    const menu = page.locator('#menu'); await page.goto('/en/chapters/'); await openMenu(page); await shot(page, info, 'menu'); await page.keyboard.press('Escape'); await expect(menu).toBeHidden();
    await openMenu(page); await menu.locator('[data-close]').click(); await expect(menu).toBeHidden(); await openMenu(page); await menu.getByRole('link', { name: 'Templates', exact: true }).click(); await arrive(page, '/en/toolbox/');
  });
  test('手指按的东西都不小于 40 像素高', async ({ page }) => {
    const bad = []; for (const u of ['/en/', '/zh/', '/en/chapters/', '/chapters/', '/en/core/how-to/run-mil/', '/en/quiz/', '/en/ask/', '/en/toolbox/', '/en/terms/', '/terms/', '/en/chapters/4-delivery/', SCENES[1]]) {
      await page.goto(u); if (u.includes('quiz')) await expect(page.locator('.qz-doors')).toBeVisible();
      bad.push(...await page.locator('button, select, summary, .logo, .home-name, .home-more a, .home-go, main nav a, main .chapters a, main .meta a, footer a').evaluateAll((l, at) => l.filter((e) => e.checkVisibility() && !e.closest('dialog') && e.getBoundingClientRect().height < 39.5).map((e) => `${at} ${e.textContent.trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().height)}`), u));
    } expect(bad).toEqual([]);
  });
});
test.describe('电脑顶栏', () => { onlyComputer(); for (const [from, nav] of [['/en/quiz/', '.top nav']]) test(`三个去处，点了去那一页，那里亮着的就是它 ${from}`, async ({ page }) => { for (const [name, to] of [['Tools', '/en/toolbox/'], ['Handbook', '/en/chapters/'], ['Examples', '/en/projects/']]) { await page.goto(from); await expect(page.locator(`${nav} a`)).toHaveCount(3); await page.locator(nav).getByRole('link', { name, exact: true }).click(); await arrive(page, to); await expect(page.locator('.top nav a[aria-current]')).toHaveText(name); } }); });
test('深浅色：先跟设备，点一下就换，刷新后还记得', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'dark' }); await page.goto('/en/core/how-to/run-mil/'); await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark'); await shot(page, info, 'dark');
  await flip(page); await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
test('语言：按一下，到同一页的另一种语言', async ({ page }) => { await page.goto('/en/core/how-to/run-mil/'); await toLanguage(page, 'zh'); await arrive(page, '/core/how-to/run-mil/'); await expect(page.locator('html')).toHaveAttribute('lang', 'zh'); });
test.describe('中文浏览器', () => {
  test.use({ locale: 'zh-CN' });
  test('语言：打开网站先到中文首页，换成英文就留在英文', async ({ page }) => {
    await page.goto('/', { waitUntil: 'commit' }); await arrive(page, '/zh/'); await toLanguage(page, 'en'); await arrive(page, '/');
    await page.waitForTimeout(500); expect(new URL(page.url()).pathname).toBe('/'); await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

/* ---------- 流程图和图 ---------- */
const drawn = async (page, u) => { await page.goto(u); const svg = page.locator('main .mm svg').first(); await expect(svg).toBeVisible({ timeout: 20_000 }); await expect(page.locator('pre.mermaid')).toHaveCount(0); await svg.scrollIntoViewIfNeeded(); return svg; };
test('流程图：换成深色后重画，字还看得清', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: 'light' }); const svg = await drawn(page, '/en/core/how-to/build-schedule/'), id = await svg.getAttribute('id');
  await flip(page); await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark'); await expect(svg).not.toHaveAttribute('id', id); await svg.scrollIntoViewIfNeeded(); await shot(page, info, 'chart-dark');
  const paper = await background(page), words = await svg.locator('.sectionTitle, .grid .tick text').evaluateAll((l) => l.map((t) => [t.textContent, getComputedStyle(t).fill])); expect(words.length).toBeGreaterThan(0); expect(words.filter(([, ink]) => contrast(ink, paper) < 4.5)).toEqual([]);
});
test('流程图：都画得出来，字够大', async ({ page }, info) => {
  test.setTimeout(180_000); const list = inLang(PAGES, 'en').filter((u) => !u.includes('/software/') && HTML.get(u).includes('class="mermaid"')), small = []; expect(list.length).toBeGreaterThan(0);
  for (const u of list) { const px = await smallestWord(await drawn(page, u)); await shot(page, info, 'chart-' + slug(u)); if (px < 10) small.push(`${u} ${px.toFixed(1)}px`); } expect(small).toEqual([]);
});
// 每章里讲做法的页：主图在、字够大、折起来的打得开
const HOW = ['core/how-to/get-others-to-deliver', 'hardware/how-to/forecast-to-payment', 'hardware/how-to/plan-materials', 'hardware/how-to/price-review', 'hardware/how-to/plan-production', 'hardware/how-to/delivery-plan', 'hardware/how-to/receipt-to-payment', 'hardware/how-to/read-rfq', 'hardware/how-to/quote-and-handover', 'core/how-to/risk-register', 'core/reference/decision-rights', 'hardware/how-to/price-down-brief', 'hardware/how-to/line-down-response', 'hardware/how-to/grey-areas', 'core/how-to/scope-statement'];
for (const [lang, base] of [['en', '/en/'], ['zh', '/']]) {
  test(`主图：在页上，字够大，折起来的打得开（${lang}）`, async ({ page }, info) => {
    test.setTimeout(180_000); const bad = [];
    for (const n of HOW) {
      await page.goto(`${base}${n}/`); await page.evaluate(() => document.fonts.ready); await shot(page, info, `${lang}-${slug(n)}`); const figure = page.locator('main .fig svg:visible').filter({ has: page.locator('text') });
      if (await figure.count()) { const px = await smallestWord(figure.first()); if (px < 10) bad.push(`${n}：图里最小的字 ${px.toFixed(1)}px`); } else if (!(await page.locator('main article :is(table, .path):visible').count())) bad.push(`${n}：没有图，也没有表`);
      const fold = await page.locator('main article details:not([open]) > summary:visible').last().elementHandle({ timeout: 5000 }); await fold.click(); if (!(await fold.evaluate((s) => s.parentElement.open))) bad.push(`${n}：折起来的打不开`);
    } expect(bad).toEqual([]);
  });
  test(`从预测到收款：七站都在图上（${lang}）`, async ({ page }, info) => {
    await page.goto(`${base}hardware/how-to/forecast-to-payment/`); const figure = page.locator('main #fig-1 svg:visible'); await expect(figure).toHaveCount(1); await figure.scrollIntoViewIfNeeded(); await shot(page, info, `loop-${lang}`);
    const words = await figure.locator('text').allTextContents(); expect(['1', '2', '3', '4', '5', '6', '7'].filter((n) => !words.some((w) => w.trim() === n))).toEqual([]);
  });
  test(`8D：D0 到 D8 在目录里，按 D4 就到 D4（${lang}）`, async ({ page }, info) => {
    await page.goto(`${base}core/how-to/run-8d/`); await shot(page, info, `8d-${lang}`); const steps = Array.from({ length: 9 }, (_, i) => 'D' + i), first = (l) => l.map((t) => t.trim().slice(0, 2));
    // 第一屏之后紧接着就是 D0 到 D8，中间不插别的节
    expect(first(await page.locator('main article h2').allTextContents()).slice(0, 9)).toEqual(steps);
    // 宽屏目录在右边；窄屏收成一行，先打开
    const wide = page.viewportSize().width >= 1280, list = page.locator(wide ? '.rail [data-toc] a' : 'main .contents a').filter({ hasText: /^\s*D[0-8]/ }); if (!wide) await page.locator('main .contents summary').click();
    await expect(list).toHaveCount(9); for (let i = 0; i < 9; i++) await expect(list.nth(i)).toBeVisible(); await list.nth(4).click();
    const top = () => page.evaluate(() => [...document.querySelectorAll('main article h2')].find((h) => /^\s*D4/.test(h.textContent)).getBoundingClientRect().top); await expect.poll(async () => { const y = await top(); return y >= 0 && y < 300; }).toBe(true); await shot(page, info, `8d-d4-${lang}`);
  });
}

/* ---------- 案例、上一页下一页 ---------- */
test.describe('案例和翻页', () => {
  onlyComputer();
  for (const u of ['/hardware/cases/8d-rejected-twice/', '/en/hardware/cases/8d-rejected-twice/']) test(`案例：选错了，标出你选的和更好的 ${u}`, async ({ page }) => { await page.goto(u); const o = page.locator('.opts > li'); await o.first().click(); await expect(o.first()).toHaveClass(/mine/); await expect(o.nth(1)).toHaveClass(/right/); await expect(page.locator('.opts > li.right')).toHaveCount(1); });
  test('案例：只用键盘也能选', async ({ page }) => { await page.goto('/en/hardware/cases/yield-stuck-at-92/'); await expect(page.locator('.why')).toBeHidden(); await page.locator('.opts > li').first().focus(); await page.keyboard.press('Enter'); await expect(page.locator('.why')).toBeVisible(); });
  for (const base of ['/en/', '/']) test(`翻页：第 4 章从第一页一路按到最后一页 ${base}`, async ({ page }) => {
    test.setTimeout(120_000); await page.goto(`${base}chapters/4-delivery/`); const want = await hrefs(page.locator('main .rows a')); expect(want.length).toBeGreaterThan(1); await page.locator('main .rows a').first().click();
    for (const [i, u] of want.entries()) { await arrive(page, u); if (i < want.length - 1) await page.locator('.turn-page a[rel=next]').click(); }
  });
});

/* ---------- 键盘 ---------- */
test.describe('键盘', () => {
  onlyComputer();
  for (const u of ['/', '/en/chapters/', '/en/core/how-to/run-mil/', '/en/core/explanation/stage-gates/']) test(`按 Tab：先出现「跳到正文」，之后停在哪都看得见 ${u}`, async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Safari 默认不让 Tab 停在链接上，由读者自己打开'); test.setTimeout(120_000); await page.goto(u); await page.keyboard.press('Tab'); await expect(page.locator('.skip')).toBeFocused();
    const lost = []; let inMain = 0;
    for (let i = 0; i < 400; i++) {
      await page.keyboard.press('Tab');
      const x = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body || e.matches('html, .skip')) return 'end'; const s = getComputedStyle(e), r = e.getBoundingClientRect(), around = (e.matches('.tool-card .link') ? ['', '::after'] : ['']).some((x) => { const y = getComputedStyle(e, x || null); return y.outlineStyle !== 'none' && parseFloat(y.outlineWidth) >= 2; }) /* 卡片的框画在 ::after 上，围住整张卡 */; return { main: !!e.closest('main'), lost: (!around && !e.closest('.ask') && !(e.id === 'home-q' && parseFloat(getComputedStyle(document.querySelector('.home-field'), '::after').height) > 2.5) /* 首页写字的那一行：停在上面时，那条线变粗 */) || +s.opacity === 0 || !r.width ? e.outerHTML.slice(0, 90) : '' }; });
      if (x === 'end') break; inMain += x.main; if (x.lost) lost.push(x.lost);
    } expect(lost).toEqual([]); expect(inMain).toBeGreaterThan(u === '/' ? 3 : 5);
  });
});

/* ---------- 旧网址、错网址 ---------- */
test.describe('网址', () => {
  onlyComputer();
  test('旧网址：每一个都跳到真的页', async ({ page }) => {
    test.setTimeout(180_000); expect(MOVES.length).toBeGreaterThanOrEqual(72); const bad = [];
    for (const [from, to] of MOVES) { await page.goto(from, { waitUntil: 'commit' }); await page.waitForURL((u) => u.pathname === to, { timeout: 10_000 }).catch(() => {}); if (new URL(page.url()).pathname !== to || !PAGES.includes(to) || !(await page.locator('main h1').count())) bad.push(`${from} → ${page.url()}`); } expect(bad).toEqual([]);
  });
  test('旧网址带着 #锚点，跳过去还在', async ({ page }) => { await page.goto('/reference/glossary/#fai', { waitUntil: 'commit' }); await arrive(page, '/core/reference/glossary/'); expect(new URL(page.url()).hash).toBe('#fai'); });
  test('网址打错：给我们自己的页，有路回去', async ({ page }) => { const r = await page.goto('/en/no-such-page/'); expect(r.status()).toBe(404); await expect(page.locator('main h1')).toContainText('Page not found'); await page.locator('main section a[href="/"]').click(); await arrive(page, '/'); });
});

/* ---------- 打印 ---------- */
test.describe('打印', () => {
  onlyComputer();
  for (const u of ['/en/core/how-to/run-8d/', '/core/how-to/run-8d/']) test(`只留正文，浅色，折起来的都展开 ${u}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' }); await page.goto(u); await page.emulateMedia({ media: 'print', colorScheme: 'dark' }); await expect(page.locator('main h1')).toBeVisible(); await expect(page.locator('.top')).toBeHidden(); expect(contrast(await background(page), 'rgb(0, 0, 0)')).toBeGreaterThan(15);
    // 网站说的是「浏览器做得到就展开」：不认识 ::details-content 的旧浏览器不算错。测试用的三种都认识
    expect(await page.evaluate(() => CSS.supports('selector(::details-content)'))).toBe(true);
    const folds = await page.locator('main article details:not([open])').evaluateAll((l) => l.map((d) => { const s = d.querySelector('summary'), rest = [...d.children].filter((x) => x !== s && getComputedStyle(x).display !== 'none'); return { name: s.textContent.trim().slice(0, 40), open: rest.length > 0 && rest.every((x) => x.checkVisibility()) && d.getBoundingClientRect().height > s.getBoundingClientRect().height + 10 }; }));
    expect(folds.length).toBeGreaterThan(0); expect(folds.filter((x) => !x.open)).toEqual([]);
  });
  // A4 去掉边约 710 宽：屏幕上这么窄是手机版面，纸上要用电脑的版面
  test('纸上用电脑的版面：图是宽的那张，栏目多的空表是一格一格的', async ({ page }) => {
    await page.setViewportSize({ width: 710, height: 1000 }); await page.emulateMedia({ media: 'print' }); const show = (sel) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).display);
    await page.goto('/en/core/how-to/run-8d/'); await expect(page.locator('main .fig .on-wide').first()).toBeVisible(); await expect(page.locator('main .fig .on-phone').first()).toBeHidden();
    const form = PAGES.find((u) => /class="tb form-t fields"/.test(HTML.get(u))); expect(form).toBeTruthy(); await page.goto(form); expect(await show('main .form .fields tr')).toBe('grid'); expect(await show('main .form .fields thead')).toBe('none');
  });
  test('案例的分析没选也印出来', async ({ page }) => { await page.goto('/en/hardware/cases/8d-rejected-twice/'); await expect(page.locator('.why')).toBeHidden(); await page.emulateMedia({ media: 'print' }); await expect(page.locator('.why')).toBeVisible(); });
});

/* ---------- 宽表格、每一页的排版 ---------- */
const slides = (page) => page.evaluate((w) => { const d = document.documentElement; return Math.max(0, d.scrollWidth - Math.min(d.clientWidth, w)); }, page.viewportSize().width);
test.describe('宽表格', () => {
  onlyPhone();
  for (const u of PAGES.filter((x) => widest(HTML.get(x)) > 9)) test(`超过 9 列的表，手机上整页不左右滑 ${u}`, async ({ page }, info) => {
    await page.goto(u); expect(await slides(page)).toBeLessThanOrEqual(1); const row = page.locator('main tr:has(td.rest)').first();
    if (await row.count()) { // 先看前几格，别的按加号才出来
      const more = row.locator('td.more:not(:empty)').first(); await expect(more).toBeHidden(); await row.locator('td.rest summary').click(); await expect(more).toBeVisible(); expect(await slides(page)).toBeLessThanOrEqual(1);
    } await shot(page, info, 'wide-table-' + slug(u));
  });
});
// 320 是最窄的手机，也是电脑上放大到 400% 的宽度。只看手机上还排成格子的那几种表，别的一行变一块，不会宽
test.describe('最窄的手机', () => {
  onlyPhone();
  test('320 宽：排成格子的表不伸出正文那一栏，整页不左右滑', async ({ page }) => {
    test.setTimeout(300_000); const { height } = page.viewportSize(), bad = [], list = PAGES.filter((u) => /class="tb [^"]*\bslim\b/.test(HTML.get(u))); expect(list.length).toBeGreaterThan(20); await page.setViewportSize({ width: 320, height });
    for (const u of list) { await page.goto(u); await page.evaluate(() => document.fonts.ready); const out = await page.locator('main .tb.slim:visible').evaluateAll((l) => l.map((e) => Math.round(e.querySelector('table').getBoundingClientRect().width - e.getBoundingClientRect().width)).filter((n) => n > 1)); const s = await slides(page); if (out.length || s > 1) bad.push(`${u} 表宽出 ${out.join('、') || 0}px，整页 ${s}px`); }
    expect(bad).toEqual([]);
  });
});
// 每一页都打开。分成几份，好几个浏览器一起跑
const PARTS = 8;
for (let n = 0; n < PARTS; n++) test(`每一页：没有字被切掉、跑到屏幕外，没有脚本错误，没有缺文件，第 ${n + 1} 份`, async ({ page }, info) => {
  test.setTimeout(300_000); const bad = [], errors = []; page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`)); page.on('response', (r) => { if (r.status() >= 400) errors.push(`${page.url()} ${r.status()} ${r.url()}`); });
  for (const u of PAGES.filter((_, i) => i % PARTS === n)) {
    await page.goto(u);
    const x = await page.evaluate(async (screen) => {
      await document.fonts.ready; const root = document.documentElement, W = Math.min(root.clientWidth, screen), out = new Set(), seen = new Map(); if (root.scrollWidth > W + 1) out.add(`整页能左右滑 ${root.scrollWidth - W}px：` + [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right + scrollX > W + 1).slice(-3).map((e) => `${e.tagName}.${e.className?.baseVal ?? e.className} ${e.textContent.trim().slice(0, 20)}`).join('；'));
      // 只给读屏听的字缩成 1 像素，不算；同一个框只量一次
      const box = (p) => { if (!seen.has(p)) { const s = getComputedStyle(p), clip = /hidden|clip/.test(s.overflowX); seen.set(p, { unseen: clip && s.position === 'absolute' && p.offsetWidth <= 1, clip: clip && p.getBoundingClientRect() }); } return seen.get(p); };
      const past = (b, l, r) => b.right > r + 1 || b.left < l - 1;
      const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const t = w.currentNode, e = t.parentElement; if (!t.data.trim() || e.closest('script, style, svg, textarea, option') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const up = []; for (let p = e; p && p.tagName !== 'MAIN'; p = p.parentElement) up.push(box(p)); if (up.some((b) => b.unseen)) continue;
        const r = document.createRange(), word = t.data.trim().slice(0, 30), rects = () => [...r.getClientRects()].filter((b) => b.width >= 1); r.selectNodeContents(t); let lines = rects();
        // 折行的地方连着几个空格，空格会伸出去，看不见也不算。伸出去的时候，再一个词一个词量
        if (lines.some((b) => past(b, 0, W) || up.some(({ clip }) => clip && past(b, clip.left, clip.right)))) lines = [...t.data.matchAll(/\S+/g)].flatMap((m) => { r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); return rects(); });
        if (lines.some((b) => past(b, 0, W))) out.add('在屏幕外：' + word); if (up.some(({ clip }) => clip && lines.some((b) => past(b, clip.left, clip.right)))) out.add('被切掉：' + word);
      } return [...out].slice(0, 5);
    }, page.viewportSize().width); if (x.length) bad.push([u, ...x]);
  }
  if (n === 0) for (const [name, u] of [['home-en', '/en/'], ['home-zh', '/zh/'], ['page', '/en/core/how-to/run-mil/'], ['table', '/en/core/reference/templates/mil/']]) { await page.goto(u); await shot(page, info, name); }
  expect({ bad, errors }).toEqual({ bad: [], errors: [] });
});
