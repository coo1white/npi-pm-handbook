/* 开口练：录音、回放、用 Whisper 转文字、复制给自己的 AI。
   录音只在内存里，这个文件里没有任何上传。转文字在 stt/worker.js 里跑，用的是读者自己的设备。 */
(() => {
  const ME = document.currentScript && document.currentScript.src;
  document.querySelectorAll('[data-say]').forEach((box) => {
    const zh = box.dataset.lang === 'zh', $ = (s) => box.querySelector(s), T = (a, b) => (zh ? a : b);
    const text = $('#say-text'), how = $('[data-how]'), note = $('[data-note]'), rec = $('[data-rec]'), lab = rec.querySelector('span'), clock = $('[data-clock]'), play = $('[data-play]'), audio = $('audio'), sel = $('#say-lang'), pre = $('[data-prompt]'), go = $('[data-stt]'), bar = $('progress');
    const KEY = 'yokoten:say:' + box.dataset.say, tpl = pre.textContent;
    const save = () => { try { text.value ? localStorage.setItem(KEY, text.value) : localStorage.removeItem(KEY); } catch {} pre.textContent = tpl.replace('{{answer}}', () => text.value.trim() || '…'); };
    try { text.value = localStorage.getItem(KEY) || ''; } catch {}
    save(); text.addEventListener('input', () => { save(); next(); });
    let mr, stream, url, blob, timer, t0, wk, had = false, turned = false, job = 0; // job：删掉、清空、重录之后，还没转完的那次作废
    try { had = localStorage.getItem('yokoten:whisper') === '1'; } catch {}
    // 一个时候只有一个蓝色按钮，就是下一步：先录音；录好了，转成文字；有了文字，或者只能打字，复制给 AI。正在录的时候是红色的「停」
    const next = () => { const on = box.classList.contains('on'), b = on ? null : blob && !turned && !go.hidden ? go : blob || text.value.trim() || $('.rec').hidden ? $('[data-copy]') : rec; [rec, go, $('[data-copy]')].forEach((x) => x.classList.toggle('main', x === b)); };
    const goLabel = () => { go.textContent = had ? T('转成文字', 'Turn it into text') : T('转成文字（第一次要下载约 110 MB）', 'Turn it into text (first time: about 110 MB to download)'); };
    goLabel(); go.hidden = 'typeOnly' in box.dataset;
    const failed = (why) => { bar.hidden = true; go.disabled = false; how.textContent = T('这台设备没转成。录音还在，可以听；文字请打进来，或者用键盘的听写再说一遍。', "This device couldn't turn it into text. Your recording is still here. Type the words, or say them again with your keyboard's dictation."); console.warn('[say]', why); };
    // 录音解成 16 kHz 单声道，交给 Whisper；全程不离开这个页面
    go.addEventListener('click', async () => {
      if (!blob) return; const me = ++job; go.disabled = true; bar.hidden = false; bar.removeAttribute('value'); how.textContent = had ? T('正在准备 Whisper……', 'Getting Whisper ready…') : T('正在下载 Whisper，只有第一次要等。', 'Downloading Whisper. You only wait for this once.');
      let pcm;
      try {
        const raw = await blob.arrayBuffer(), AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), buf = await ac.decodeAudioData(raw); ac.close();
        const n = Math.max(1, Math.ceil(buf.duration * 16000)), oc = new OfflineAudioContext(1, n, 16000), src = oc.createBufferSource(); src.buffer = buf; src.connect(oc.destination); src.start(); pcm = (await oc.startRendering()).getChannelData(0);
      } catch (e) { if (me === job) failed(e); return; }
      if (me !== job) return;
      try { wk = wk || new Worker(new URL('stt/worker.js', ME), { type: 'module' }); } catch (e) { failed(e); return; }
      wk.onerror = (e) => { wk = null; if (me === job) failed(e.message); };
      wk.onmessage = ({ data: d }) => {
        if (me !== job) return;
        if (d.p != null) { bar.value = d.p; }
        else if (d.busy) { bar.removeAttribute('value'); how.textContent = T('正在听你的录音……普通电脑大约几秒到十几秒，手机会慢一些。', 'Listening to your recording… A few seconds on most computers, longer on a phone.'); had = true; goLabel(); try { localStorage.setItem('yokoten:whisper', '1'); } catch {} }
        else if (d.error) failed(d.error);
        else { bar.hidden = true; go.disabled = false; turned = true; text.value = (text.value.trim() ? text.value.trimEnd() + '\n' : '') + d.text; save(); next(); how.textContent = T('转好了。Whisper 会悄悄改掉一些语法错误，也会漏掉 um。请对着录音，把文字改成你真正说的那句，再拿去评。', 'Done. Whisper quietly fixes some grammar mistakes and drops some "um"s. Play your recording and change the text back to what you really said before you have it judged.'); }
      };
      wk.postMessage({ audio: pcm, lang: sel.value }, [pcm.buffer]);
    });
    const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (canRec) { $('.rec').hidden = false; how.textContent = go.hidden ? T('先录下来听一遍，再把你说的打成文字。', 'Record, listen back, then type what you said.') : T('先录下来听一遍，再转成文字。直接打字也行。', 'Record, listen back, then turn it into text. Typing works too.'); }
    next();
    const cancel = () => { job++; if (go.disabled) { if (wk) wk.terminate(); wk = null; go.disabled = false; bar.hidden = true; how.textContent = ''; } };
    const drop = () => { cancel(); if (url) URL.revokeObjectURL(url); url = blob = null; audio.removeAttribute('src'); audio.load(); play.hidden = true; turned = false; next(); };
    const stop = () => { if (mr && mr.state !== 'inactive') mr.stop(); clearInterval(timer); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; box.classList.remove('on'); lab.textContent = T('再录一次', 'Record again'); next(); };
    rec.addEventListener('click', async () => {
      if (box.classList.contains('on')) { stop(); return; }
      if (rec.disabled) return; rec.disabled = true; // 等麦克风许可时再按一下，不会开第二个
      note.textContent = '';
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { how.textContent = e.name === 'NotFoundError' ? T('没找到麦克风。直接打字也一样能练。', 'No microphone found. You can type instead.') : T('这里用不了麦克风。直接打字也一样能练，或者用键盘的听写。', "The microphone isn't available here. Type instead, or use your keyboard's dictation."); return; }
      finally { rec.disabled = false; }
      drop(); const bits = []; mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => { if (e.data.size) bits.push(e.data); };
      mr.onstop = () => { blob = new Blob(bits, { type: mr.mimeType }); url = URL.createObjectURL(blob); audio.src = url; play.hidden = false; next(); };
      mr.start(); box.classList.add('on'); next(); lab.textContent = T('停', 'Stop'); t0 = Date.now(); clock.textContent = '0:00 / 2:00';
      timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); clock.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / 2:00'; if (s >= 120) stop(); }, 250);
    });
    $('[data-del]').addEventListener('click', () => { drop(); clock.textContent = ''; note.textContent = T('录音删掉了', 'Recording deleted'); });
    $('[data-clear]').addEventListener('click', () => { cancel(); text.value = ''; save(); next(); note.textContent = T('清空了', 'Cleared'); });
    $('[data-copy]').addEventListener('click', async () => {
      if (!text.value.trim()) { note.textContent = T('先说一句或写一句', 'Say or write something first'); text.focus(); return; }
      try { await navigator.clipboard.writeText(pre.textContent); note.textContent = T('复制好了，贴进你常用的 AI', 'Copied. Paste it into the AI you use'); }
      catch { $('details').open = true; const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); note.textContent = T('没能自动复制，已经帮你选中，手动复制就行', "Couldn't copy for you. The text is selected, so copy it yourself"); }
    });
    addEventListener('pagehide', () => { if (stream) stop(); cancel(); if (wk) wk.terminate(); wk = null; }); // 按后退回来时页面可能原样恢复，按钮要还能用
  });
})();
