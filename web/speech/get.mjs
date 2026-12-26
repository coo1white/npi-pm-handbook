// 开口练「转成文字」用的程序和模型，约 107 MB，不进 Git：仓库会永远变大，而且一个字都看不了。
// 用法：node speech/get.mjs            把 speech/files/ 里的文件核对指纹，放进 .public/stt/，网站从自己的域名提供，读者不连外站
//      node speech/get.mjs --record    换了版本以后，重新写一份 files.json
// 文件不在时网站照常能做出来，「开口练」还能录音、回放、打字，只是没有「转成文字」那个按钮；上线前的检查会提醒。
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const HERE = import.meta.dirname, FROM = path.join(HERE, 'files'), TO = path.join(HERE, '../.public/stt'), LIST = path.join(HERE, 'files.json');
const sha = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
if (process.argv.includes('--record')) {
  const all = fs.readdirSync(FROM, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => path.relative(FROM, path.join(d.parentPath, d.name)).split(path.sep).join('/')).sort();
  const old = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  fs.writeFileSync(LIST, JSON.stringify({ ...old, files: Object.fromEntries(all.map((f) => [f, { size: fs.statSync(path.join(FROM, f)).size, sha256: sha(path.join(FROM, f)) }])) }, null, 1) + '\n');
  console.log(`记下了 ${all.length} 个文件`);
} else {
  const { files } = JSON.parse(fs.readFileSync(LIST, 'utf8')), missing = Object.keys(files).filter((f) => !fs.existsSync(path.join(FROM, f)));
  if (missing.length) { fs.rmSync(TO, { recursive: true, force: true }); console.log(`没有语音文件（缺 ${missing.length} 个），「开口练」这次只能录音和打字`); process.exit(0); }
  for (const [f, { sha256 }] of Object.entries(files)) {
    if (sha(path.join(FROM, f)) !== sha256) { console.error(`语音文件和记录的指纹对不上：${f}`); process.exit(1); }
    fs.mkdirSync(path.dirname(path.join(TO, f)), { recursive: true }); fs.copyFileSync(path.join(FROM, f), path.join(TO, f));
  }
  console.log(`语音文件 ${Object.keys(files).length} 个，指纹都对`);
}
