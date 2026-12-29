import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { SITE } from './src/lib/site.ts';
import developerMode from './dev/mode.mjs';

/** 以前搬过家的旧网址，每个写一页跳转，保留 #锚点。名单在仓库根目录的 mkdocs.yml，加上 src/config/taxonomy.json 的 moved（/skills/ 下面的），只增不删 */
const redirects = {
  name: 'old-addresses',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const map = JSON.parse(fs.readFileSync(new URL('.data/redirects.json', import.meta.url), 'utf8'));
      for (const [from, to] of Object.entries(map)) {
        const folder = path.join(dir.pathname, from);
        if (fs.existsSync(path.join(folder, 'index.html'))) throw new Error(`旧网址 ${from} 和现在的页撞了`);
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, 'index.html'), `<!doctype html>
<html lang="zh">
<head>
  <meta charset="utf-8">
  <title>页面搬家了</title>
  <link rel="canonical" href="${SITE}${to}">
  <script>var anchor=location.hash.substr(1);location.href="${to}"+(anchor?"#"+anchor:"")</script>
  <meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><a href="${to}">这一页搬到了新地址，点这里打开</a></body>
</html>
`);
      }
    },
  },
};

/** 搜索、问手册和首页答案卡的数据是和页面一起建出来的，建的时候还不知道内容。建完以后算出指纹，写进每一页的 data-v，app.js、ask.js、cut.js 取数据时带上。为什么要指纹，见 src/lib/asset.ts */
const dataMark = {
  name: 'data-mark',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const at = (p) => path.join(dir.pathname, p), hash = createHash('sha256');
      for (const f of ['titles.json', 'ask.json', 'en/titles.json', 'en/ask.json', 'way/cards-zh.json', 'way/cards-en.json']) hash.update(fs.readFileSync(at(f)));
      const mark = hash.digest('hex').slice(0, 10);
      for (const f of fs.readdirSync(dir.pathname, { recursive: true })) if (f.endsWith('.html')) { const h = fs.readFileSync(at(f), 'utf8'); if (h.includes('data-v="0000000000"')) fs.writeFileSync(at(f), h.replace('data-v="0000000000"', `data-v="${mark}"`)); }
    },
  },
};

export default defineConfig({
  site: SITE,
  publicDir: './.public',   // read/read.py 每次重新生成：static/ 里自己写的，加上 docs/ 里原样发布的
  outDir: './dist',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [redirects, dataMark, developerMode],
  devToolbar: { enabled: false },
  // 样式照旧浏览器也认得的写法输出。不写这一行，宽度规则会变成 (width<=1023px)，Safari 16.4、Chrome 104 以前的不认，手机上会出来电脑的版面；pages.test.mjs 看着
  vite: { build: { cssTarget: ['chrome90', 'edge90', 'firefox90', 'safari14'] } },
});
