window.GrimoireFeatures = (() => {
  'use strict';

  const SVG_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  let activeRecorder = null;
  let recordedChunks = [];

  // === 1. НАТИВНЕ ЗБЕРЕЖЕННЯ ФАЙЛІВ (ANDROID APK + WEB + WINDOWS) ===
  function saveDataUrlOrText(dataUrlOrText, filename, mimeType, isText, onSaved) {
    if (window.GrimoireNative && typeof window.GrimoireNative.saveFile === 'function') {
      let b64 = dataUrlOrText;
      if (isText) {
        const bytes = new TextEncoder().encode(dataUrlOrText);
        let bin = '';
        bytes.forEach((b) => { bin += String.fromCharCode(b); });
        b64 = btoa(bin);
      }
      const res = window.GrimoireNative.saveFile(b64, filename, mimeType);
      if (onSaved) onSaved(res);
      return true;
    }
    const href = isText
      ? URL.createObjectURL(new Blob([dataUrlOrText], { type: mimeType }))
      : dataUrlOrText;
    const a = document.createElement('a');
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (isText) setTimeout(() => URL.revokeObjectURL(href), 1500);
    if (onSaved) onSaved(filename);
    return true;
  }

  // === 2. МАГНІТНЕ ВИРІВНЮВАННЯ (БЕЗ САМОПРИЛИПАННЯ ДО ГРУПИ) ===
  function computeSmartGuides(dragBlock, dragEl, allBlocks, layerEl, excludeIds) {
    if (!layerEl) return;
    layerEl.innerHTML = '';
    const SNAP = 7;
    const dw = dragEl.offsetWidth;
    const dh = dragEl.offsetHeight;
    const dX = [dragBlock.x, dragBlock.x + dw / 2, dragBlock.x + dw];
    const dY = [dragBlock.y, dragBlock.y + dh / 2, dragBlock.y + dh];

    let snappedX = null, snappedY = null;
    let guideV = null, guideH = null;

    allBlocks.forEach((other) => {
      if (other.id === dragBlock.id || (excludeIds && excludeIds.has(other.id))) return;
      const oEl = document.querySelector(`.g-block[data-id="${other.id}"]`);
      if (!oEl) return;
      const ow = oEl.offsetWidth;
      const oh = oEl.offsetHeight;
      const oX = [other.x, other.x + ow / 2, other.x + ow];
      const oY = [other.y, other.y + oh / 2, other.y + oh];

      if (snappedX === null) {
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if (Math.abs(dX[i] - oX[j]) < SNAP) {
              snappedX = dragBlock.x + (oX[j] - dX[i]);
              guideV = { x: oX[j], y1: Math.min(dragBlock.y, other.y) - 20, y2: Math.max(dragBlock.y + dh, other.y + oh) + 20 };
              break;
            }
          }
          if (snappedX !== null) break;
        }
      }
      if (snappedY === null) {
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if (Math.abs(dY[i] - oY[j]) < SNAP) {
              snappedY = dragBlock.y + (oY[j] - dY[i]);
              guideH = { y: oY[j], x1: Math.min(dragBlock.x, other.x) - 20, x2: Math.max(dragBlock.x + dw, other.x + ow) + 20 };
              break;
            }
          }
          if (snappedY !== null) break;
        }
      }
    });

    if (snappedX !== null) dragBlock.x = Math.round(snappedX);
    if (snappedY !== null) dragBlock.y = Math.round(snappedY);

    if (guideV) {
      const l = document.createElement('div');
      l.className = 'smart-guide-line v';
      l.style.cssText = `left:${guideV.x}px;top:${guideV.y1}px;height:${guideV.y2 - guideV.y1}px;`;
      layerEl.appendChild(l);
    }
    if (guideH) {
      const l = document.createElement('div');
      l.className = 'smart-guide-line h';
      l.style.cssText = `top:${guideH.y}px;left:${guideH.x1}px;width:${guideH.x2 - guideH.x1}px;`;
      layerEl.appendChild(l);
    }
  }

  function clearSmartGuides(layerEl) {
    if (layerEl) layerEl.innerHTML = '';
  }

  // === 3. MARKDOWN-ШВИДКОВВЕДЕННЯ (ANDROID GBOARD-SAFE) ===
  function handleMarkdownShortcut(richEl) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const node = sel.anchorNode;
    if (!node || node.nodeType !== 3) return;
    const norm = node.textContent.replace(/\u00A0/g, ' ');

    if (norm === '# ') {
      node.textContent = '';
      document.execCommand('formatBlock', false, 'h3');
    } else if (norm === '## ') {
      node.textContent = '';
      document.execCommand('formatBlock', false, 'h4');
    } else if (norm === '- [ ] ') {
      node.textContent = '';
      document.execCommand('insertUnorderedList', false, null);
      const li = sel.anchorNode?.nodeType === 3 ? sel.anchorNode.parentElement?.closest('li') : sel.anchorNode?.closest?.('li');
      if (li) {
        li.textContent = '☐ ';
        const range = document.createRange();
        range.setStart(li.firstChild, 2);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } else if (norm === '---') {
      node.textContent = '';
      document.execCommand('insertHTML', false, '<hr><p><br></p>');
    }
  }

  // === 4. ЗВОРОТНІ ПОСИЛАННЯ (BACKLINKS) ===
  function getBacklinksForBlock(canvas, targetId) {
    const map = new Map();
    (canvas.blocks || []).forEach((b) => {
      if (b.id === targetId) return;
      if (b.html && b.html.includes(`data-target-block="${targetId}"`)) {
        map.set(b.id, b.title || 'Block');
      }
    });
    (canvas.connections || []).forEach((cn) => {
      if (cn.to?.blockId === targetId && cn.from?.blockId !== targetId) {
        const src = canvas.blocks.find((x) => x.id === cn.from.blockId);
        if (src) map.set(src.id, src.title || 'Block');
      }
    });
    return Array.from(map.entries()).map(([id, title]) => ({ id, title }));
  }

  // === 5. ГОЛОСОВІ НОТАТКИ ===
  async function toggleVoiceRecord(btn, getBlock, onAdded, onDenied) {
    if (activeRecorder && activeRecorder.state === 'recording') {
      activeRecorder.stop();
      btn.classList.remove('recording');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      activeRecorder = new MediaRecorder(stream);
      btn.classList.add('recording');
      activeRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
      activeRecorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(recordedChunks, { type: activeRecorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          const b = getBlock();
          b.audios = b.audios || [];
          b.audios.push({ id: 'aud_' + Date.now(), src: reader.result });
          onAdded(b);
        };
        reader.readAsDataURL(blob);
      };
      activeRecorder.start();
    } catch {
      btn.classList.remove('recording');
      if (onDenied) onDenied();
    }
  }

  function createAudioElement(b, aud, blockEl, onRemove) {
    const card = document.createElement('div');
    card.className = 'g-audio-card';
    card.innerHTML = `
      <audio controls src="${aud.src}"></audio>
      <button class="icon-mini-btn" title="Delete"><svg ${SVG_ATTR} width="15" height="15"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg></button>
    `;
    card.querySelector('button').onclick = (e) => {
      e.stopPropagation();
      b.audios = (b.audios || []).filter((x) => x.id !== aud.id);
      onRemove(b, blockEl);
    };
    return card;
  }

  // === 6. СКЕТЧ / ПЕРО (ПРОЗОРИЙ ФОН + СПРАВЖНЯ ГУМКА) ===
  function createSketchElement(b, sk, blockEl, t, onChange, onDelete) {
    const wrap = document.createElement('div');
    wrap.className = 'g-sketch-wrap';
    wrap.innerHTML = `
      <div class="g-sketch-tools">
        <input type="color" class="rt-color" value="#4f46e5" title="Pen color">
        <input type="range" min="1" max="14" value="3" style="width:64px">
        <button class="ui-btn small" data-act="erase">${t('sketchEraser')}</button>
        <button class="ui-btn small" data-act="clear">${t('sketchClear')}</button>
        <button class="ui-btn small danger" data-act="del">✕</button>
      </div>
      <canvas class="g-sketch-canvas" width="520" height="200"></canvas>
    `;
    const canvas = wrap.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const colorInp = wrap.querySelector('input[type="color"]');
    const sizeInp = wrap.querySelector('input[type="range"]');
    let erasing = false;
    let drawing = false;

    if (sk.dataUrl) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = sk.dataUrl;
    }

    const getPt = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / (r.width || 1)) * canvas.width,
        y: ((e.clientY - r.top) / (r.height || 1)) * canvas.height
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pt = getPt(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const pt = getPt(e);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
      ctx.strokeStyle = colorInp.value;
      ctx.lineWidth = erasing ? Number(sizeInp.value) * 3.5 : Number(sizeInp.value);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    });
    const endStroke = () => {
      if (!drawing) return;
      drawing = false;
      ctx.globalCompositeOperation = 'source-over';
      sk.dataUrl = canvas.toDataURL('image/png');
      onChange(b, blockEl);
    };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);

    wrap.querySelector('[data-act="erase"]').onclick = (e) => {
      erasing = !erasing;
      e.currentTarget.classList.toggle('primary', erasing);
    };
    wrap.querySelector('[data-act="clear"]').onclick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sk.dataUrl = '';
      onChange(b, blockEl);
    };
    wrap.querySelector('[data-act="del"]').onclick = () => {
      b.sketches = (b.sketches || []).filter((x) => x.id !== sk.id);
      onDelete(b, blockEl);
    };
    return wrap;
  }

  // === 7. БЕКАП ФАЙЛОМ (.grimoire) ===
  function exportBackup(state, onSaved) {
    const payload = JSON.stringify({ app: 'Grimoire', version: 1, exportedAt: Date.now(), state });
    const filename = `grimoire-backup-${new Date().toISOString().slice(0, 10)}.grimoire`;
    saveDataUrlOrText(payload, filename, 'application/json', true, onSaved);
  }

  function importBackupFile(file, state, onDone, onError) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const parsed = JSON.parse(r.result);
        const importedState = parsed.state || parsed;
        if (!Array.isArray(importedState.canvases)) throw new Error('Invalid');
        importedState.canvases.forEach((rc) => {
          const idx = state.canvases.findIndex((c) => c.id === rc.id);
          if (idx === -1) state.canvases.unshift(rc);
          else if ((rc.updatedAt || 0) >= (state.canvases[idx].updatedAt || 0)) state.canvases[idx] = rc;
        });
        if (Array.isArray(importedState.customTemplates)) {
          state.customTemplates = state.customTemplates || [];
          importedState.customTemplates.forEach((tpl) => {
            if (!state.customTemplates.some((x) => x.id === tpl.id)) state.customTemplates.push(tpl);
          });
        }
        onDone();
      } catch {
        if (onError) onError();
      }
    };
    r.readAsText(file);
  }

  // === 8. ANDROID SHARE ===
  function consumeAndroidShare() {
    try {
      if (window.GrimoireNative && typeof window.GrimoireNative.consumeShare === 'function') {
        const raw = window.GrimoireNative.consumeShare();
        return raw ? JSON.parse(raw) : null;
      }
    } catch {}
    return null;
  }

  return {
    saveDataUrlOrText,
    computeSmartGuides,
    clearSmartGuides,
    handleMarkdownShortcut,
    getBacklinksForBlock,
    toggleVoiceRecord,
    createAudioElement,
    createSketchElement,
    exportBackup,
    importBackupFile,
    consumeAndroidShare
  };
})();