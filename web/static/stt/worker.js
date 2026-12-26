/* 在读者自己的设备上跑 Whisper（OpenAI 开源的 base 模型，MIT）。模型文件和程序都从本站拿，声音不出这个页面。 */
import { pipeline, env } from './transformers.min.js';
const HERE = new URL('./', import.meta.url).href, M = 'whisper-base';
env.allowRemoteModels = false; env.allowLocalModels = true; env.localModelPath = 'own/';
env.backends.onnx.wasm.numThreads = 1; env.backends.onnx.wasm.wasmPaths = { mjs: HERE + 'ort-wasm-simd-threaded.asyncify.mjs', wasm: HERE + 'ort-wasm-simd-threaded.asyncify.wasm' };
// 大文件切成几块放在本站；进度按真正收到的字节算；下过一次就留在浏览器里
const PARTS = { 'encoder_model_int8.onnx': ['encoder.bin'], 'decoder_model_merged_int8.onnx': ['decoder0.bin', 'decoder1.bin'] }, TOTAL = 76.9e6;
let got = 0;
const store = async () => { try { return await caches.open('yokoten-whisper-1'); } catch { return null; } };
const pull = async (url) => {
  const c = await store(), hit = c && await c.match(url).catch(() => null);
  if (hit) { const b = new Uint8Array(await hit.arrayBuffer()); got += b.length; postMessage({ p: Math.min(1, got / TOTAL), cached: true }); return b; }
  const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url);
  const rd = r.body.getReader(), bits = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; bits.push(value); n += value.length; got += value.length; postMessage({ p: Math.min(1, got / TOTAL) }); }
  const out = new Uint8Array(n); let o = 0; for (const b of bits) { out.set(b, o); o += b.length; }
  if (c) await c.put(url, new Response(out)).catch(() => {});
  return out;
};
env.useBrowserCache = false;
env.fetch = async (u, opt) => {
  const raw = String(u && u.url || u), url = raw.startsWith('own/') ? HERE + 'models/' + raw.slice(4) : raw, name = url.split('/').pop();
  if (!url.startsWith(HERE)) throw new Error('blocked: ' + url); // 只许拿本站的文件
  if (opt && opt.method === 'HEAD') return fetch(url, opt);
  if (PARTS[name]) { const base = url.slice(0, -name.length), a = []; for (const p of PARTS[name]) a.push(await pull(base + p)); const out = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of a) { out.set(x, o); o += x.length; } return new Response(out, { headers: { 'content-length': String(out.length) } }); }
  return fetch(url, opt);
};
let asr;
onmessage = async ({ data }) => {
  try {
    asr = asr || pipeline('automatic-speech-recognition', M, { dtype: 'int8', device: 'wasm' }); const run = await asr;
    postMessage({ busy: 1 });
    const r = await run(data.audio, { language: data.lang, task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 });
    postMessage({ text: r.text.trim() });
  } catch (e) { asr = null; got = 0; postMessage({ error: String(e && e.message || e) }); }
};
