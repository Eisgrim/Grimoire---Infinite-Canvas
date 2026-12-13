window.GrimoireFeatures = (() => {
  'use strict';

  const SVG_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  let activeRecorder = null;
  let recordedChunks = [];

  // === 0. БЕЗПЕКА ТА САНІТИЗАЦІЯ HTML / URL / КОЛЬОРІВ ===
  function isSafeImageSrc(src) {
    if (typeof src !== 'string') return false;
    const trimmed = src.trim();
    return /^data:image\/(png|jpe?g|gif|webp|bmp);base64,/i.test(trimmed) || /^https?:\/\//i.test(trimmed) || /^\.?\//.test(trimmed);
  }

  function isSafeAudioSrc(src) {
    if (typeof src !== 'string') return false;
    const trimmed = src.trim();
    return /^data:audio\/(webm|mp4|mpeg|mp3|ogg|wav|aac|x-m4a)(?:;\s*codecs=[a-z0-9,._+-]+)?;base64,/i.test(trimmed) || /^https?:\/\//i.test(trimmed) || /^\.?\//.test(trimmed);
  }

  function isSafeCssColor(col) {
    if (typeof col !== 'string') return false;
    const s = col.trim();
    if (!s) return false;
    if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) return true;
    if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i.test(s)) return true;
    if (/^hsla?\(\s*\d{1,3}(?:deg)?\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i.test(s)) return true;
    return /^[a-z]{3,20}$/i.test(s) && !/^(expression|javascript|vbscript)$/i.test(s);
  }

  function sanitizeColor(col, fallback = '') {
    return isSafeCssColor(col) ? col.trim() : fallback;
  }

  function isDangerousAttrUri(val) {
    const clean = String(val || '').replace(/[\u0000-\u0020]+/g, '');
    if (/^(javascript|vbscript):/i.test(clean)) return true;
    if (/^data:/i.test(clean)) {
      return !/^data:image\/(png|jpe?g|gif|webp|bmp);base64,/i.test(clean);
    }
    return false;
  }

  function sanitizeHtml(rawHtml) {
    if (typeof rawHtml !== 'string' || !rawHtml) return '';
    if (typeof DOMParser === 'function') {
      try {
        const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
        doc.querySelectorAll('script, iframe, object, embed, link, meta, base, form, style, applet').forEach((el) => el.remove());
        doc.querySelectorAll('*').forEach((el) => {
          Array.from(el.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            const val = (attr.value || '').trim();
            if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction') {
              el.removeAttribute(attr.name);
            } else if ((name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action') && isDangerousAttrUri(val)) {
              el.removeAttribute(attr.name);
            }
          });
        });
        return doc.body.innerHTML;
      } catch {}
    }
    return rawHtml
      .replace(/<\s*(script|iframe|object|embed|style|link|meta|base|form|applet)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
      .replace(/<\s*(script|iframe|object|embed|style|link|meta|base|form|applet)[^>]*\/?\s*>/gi, '')
      .replace(/\s(?:on[a-z]+|srcdoc|formaction)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\b(href|src|xlink:href|action)\s*=\s*(['"])\s*(?:javascript|vbscript|data\s*:\s*(?:text\/html|image\/svg\+xml))[^'"]*\2/gi, '$1=$2#$2');
  }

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

  // === 1b. СТИСНЕННЯ ЗАВАНТАЖЕНИХ ЗОБРАЖЕНЬ ===
  function readImageAsOptimizedDataUrl(file, maxDim = 1920, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Read failed'));
      reader.onload = () => {
        const rawUrl = reader.result;
        if (file.type === 'image/gif' || file.size <= 350 * 1024) {
          resolve(rawUrl);
          return;
        }
        const img = new Image();
        img.onload = () => {
          try {
            const w = img.naturalWidth || img.width;
            const h = img.naturalHeight || img.height;
            if (!w || !h || (w <= maxDim && h <= maxDim && file.size <= 1200 * 1024)) {
              resolve(rawUrl);
              return;
            }
            const scale = Math.min(1, maxDim / Math.max(w, h));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(w * scale));
            canvas.height = Math.max(1, Math.round(h * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const outMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
            resolve(canvas.toDataURL(outMime, quality));
          } catch {
            resolve(rawUrl);
          }
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  // === 2. МАГНІТНЕ ВИРІВНЮВАННЯ + ПРИЛИПАННЯ ІЗ ЗАЗОРОМ 16PX ===
  function computeSmartGuides(dragBlock, dragEl, allBlocks, layerEl, excludeIds) {
    if (!layerEl) return;
    layerEl.innerHTML = '';
    const SNAP = 7;
    const GAP = 16;
    const dw = dragEl.offsetWidth;
    const dh = dragEl.offsetHeight;
    const dX = [dragBlock.x, dragBlock.x + dw / 2, dragBlock.x + dw];
    const dY = [dragBlock.y, dragBlock.y + dh / 2, dragBlock.y + dh];

    let snappedX = null, snappedY = null;
    let guideV = null, guideH = null;
    let gapBoxX = null, gapBoxY = null;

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
      if (snappedX === null) {
        const yOverlap = Math.min(dragBlock.y + dh, other.y + oh) - Math.max(dragBlock.y, other.y);
        if (yOverlap > -40) {
          if (Math.abs(dragBlock.x - (other.x + ow + GAP)) < SNAP) {
            snappedX = other.x + ow + GAP;
            const yTop = Math.max(dragBlock.y, other.y);
            const yBot = Math.min(dragBlock.y + dh, other.y + oh);
            gapBoxX = { x: other.x + ow, y: yBot > yTop ? yTop : Math.min(dragBlock.y, other.y), w: GAP, h: Math.max(24, yBot > yTop ? yBot - yTop : 24) };
          } else if (Math.abs((dragBlock.x + dw) - (other.x - GAP)) < SNAP) {
            snappedX = other.x - GAP - dw;
            const yTop = Math.max(dragBlock.y, other.y);
            const yBot = Math.min(dragBlock.y + dh, other.y + oh);
            gapBoxX = { x: other.x - GAP, y: yBot > yTop ? yTop : Math.min(dragBlock.y, other.y), w: GAP, h: Math.max(24, yBot > yTop ? yBot - yTop : 24) };
          }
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
      if (snappedY === null) {
        const xOverlap = Math.min(dragBlock.x + dw, other.x + ow) - Math.max(dragBlock.x, other.x);
        if (xOverlap > -40) {
          if (Math.abs(dragBlock.y - (other.y + oh + GAP)) < SNAP) {
            snappedY = other.y + oh + GAP;
            const xL = Math.max(dragBlock.x, other.x);
            const xR = Math.min(dragBlock.x + dw, other.x + ow);
            gapBoxY = { x: xR > xL ? xL : Math.min(dragBlock.x, other.x), y: other.y + oh, w: Math.max(24, xR > xL ? xR - xL : 24), h: GAP };
          } else if (Math.abs((dragBlock.y + dh) - (other.y - GAP)) < SNAP) {
            snappedY = other.y - GAP - dh;
            const xL = Math.max(dragBlock.x, other.x);
            const xR = Math.min(dragBlock.x + dw, other.x + ow);
            gapBoxY = { x: xR > xL ? xL : Math.min(dragBlock.x, other.x), y: other.y - GAP, w: Math.max(24, xR > xL ? xR - xL : 24), h: GAP };
          }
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
    if (gapBoxX) {
      const g = document.createElement('div');
      g.className = 'smart-guide-gap';
      g.style.cssText = `left:${gapBoxX.x}px;top:${gapBoxX.y}px;width:${gapBoxX.w}px;height:${gapBoxX.h}px;`;
      layerEl.appendChild(g);
    }
    if (gapBoxY) {
      const g = document.createElement('div');
      g.className = 'smart-guide-gap';
      g.style.cssText = `left:${gapBoxY.x}px;top:${gapBoxY.y}px;width:${gapBoxY.w}px;height:${gapBoxY.h}px;`;
      layerEl.appendChild(g);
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
  async function toggleVoiceRecord(btn, getBlock, onAdded, onDenied, onUnsupported) {
    if (activeRecorder && activeRecorder.state === 'recording') {
      activeRecorder.stop();
      btn.classList.remove('recording');
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function' || typeof window.MediaRecorder !== 'function') {
      if (onUnsupported) onUnsupported();
      else if (onDenied) onDenied();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      let recOpts = undefined;
      if (typeof MediaRecorder.isTypeSupported === 'function') {
        if (MediaRecorder.isTypeSupported('audio/webm')) recOpts = { mimeType: 'audio/webm' };
        else if (MediaRecorder.isTypeSupported('audio/mp4')) recOpts = { mimeType: 'audio/mp4' };
      }
      activeRecorder = recOpts ? new MediaRecorder(stream, recOpts) : new MediaRecorder(stream);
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
    } catch (err) {
      btn.classList.remove('recording');
      if (err && (err.name === 'NotSupportedError' || err.name === 'TypeError') && onUnsupported) onUnsupported();
      else if (onDenied) onDenied();
    }
  }

  function createAudioElement(b, aud, blockEl, onRemove) {
    const card = document.createElement('div');
    card.className = 'g-audio-card';
    const audio = document.createElement('audio');
    audio.controls = true;
    if (isSafeAudioSrc(aud && aud.src)) audio.src = aud.src;
    const delBtn = document.createElement('button');
    delBtn.className = 'icon-mini-btn';
    delBtn.title = 'Delete';
    delBtn.innerHTML = `<svg ${SVG_ATTR} width="15" height="15"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`;
    delBtn.onclick = (e) => {
      e.stopPropagation();
      b.audios = (b.audios || []).filter((x) => x.id !== aud.id);
      onRemove(b, blockEl);
    };
    card.appendChild(audio);
    card.appendChild(delBtn);
    return card;
  }

  // === 6. СКЕТЧ / ПЕРО (ПРОЗОРИЙ ФОН + СПРАВЖНЯ ГУМКА + КРАПКА НА КЛІК) ===
  function createSketchElement(b, sk, blockEl, t, onChange, onDelete) {
    const wrap = document.createElement('div');
    wrap.className = 'g-sketch-wrap';
    const penColor = sanitizeColor(sk.penColor, '#4f46e5');
    const penSize = Math.min(14, Math.max(1, Number(sk.penSize) || 3));
    wrap.innerHTML = `
      <div class="g-sketch-tools">
        <input type="color" class="rt-color" title="Pen color">
        <input type="range" min="1" max="14" style="width:64px">
        <button class="ui-btn small" data-act="erase">${t('sketchEraser')}</button>
        <button class="ui-btn small" data-act="clear">${t('sketchClear')}</button>
        <button class="ui-btn small danger" data-act="del">✕</button>
      </div>
      <canvas class="g-sketch-canvas" width="520" height="200"></canvas>
    `;
    const canvas = wrap.querySelector('canvas');
    canvas.dataset.sketchId = String(sk.id || '');
    const ctx = canvas.getContext('2d');
    const colorInp = wrap.querySelector('input[type="color"]');
    const sizeInp = wrap.querySelector('input[type="range"]');
    colorInp.value = penColor;
    sizeInp.value = String(penSize);
    let erasing = false;
    let drawing = false;
    let moved = false;
    let lastPt = null;

    if (sk.dataUrl && isSafeImageSrc(sk.dataUrl)) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = sk.dataUrl;
    }

    colorInp.oninput = () => { sk.penColor = colorInp.value; };
    sizeInp.oninput = () => { sk.penSize = Number(sizeInp.value); };

    const getPt = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / (r.width || 1)) * canvas.width,
        y: ((e.clientY - r.top) / (r.height || 1)) * canvas.height
      };
    };

    const applyStrokeStyle = () => {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
      ctx.strokeStyle = colorInp.value;
      ctx.fillStyle = colorInp.value;
      ctx.lineWidth = erasing ? Number(sizeInp.value) * 3.5 : Number(sizeInp.value);
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      drawing = true;
      moved = false;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      const pt = getPt(e);
      lastPt = pt;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      moved = true;
      const pt = getPt(e);
      applyStrokeStyle();
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      lastPt = pt;
    });
    const endStroke = () => {
      if (!drawing) return;
      drawing = false;
      if (!moved && lastPt) {
        applyStrokeStyle();
        const r = Math.max(1, ctx.lineWidth / 2);
        ctx.beginPath();
        ctx.arc(lastPt.x, lastPt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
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

  // === 7. БЕКАП ФАЙЛОМ (.grimoire) З ВАЛІДАЦІЄЮ ТА САНІТИЗАЦІЄЮ ===
  function normalizeTableList(rawTables) {
    if (!Array.isArray(rawTables)) return [];
    return rawTables
      .filter((tbl) => tbl && typeof tbl === 'object' && Array.isArray(tbl.rows))
      .map((tbl) => {
        const hasHtmlCells = !!tbl.hasHtmlCells;
        const rows = tbl.rows
          .filter((r) => Array.isArray(r))
          .map((r) => r.map((cell) => (hasHtmlCells ? sanitizeHtml(String(cell ?? '')) : String(cell ?? ''))));
        return {
          ...tbl,
          id: typeof tbl.id === 'string' && tbl.id.trim() ? tbl.id : ('tbl_' + Math.random().toString(36).slice(2, 10)),
          gridColor: sanitizeColor(tbl.gridColor, '#9ca3af'),
          hasHtmlCells,
          readOnlyHeader: !!tbl.readOnlyHeader,
          rows: rows.length ? rows : [['']]
        };
      });
  }

  function normalizeImageList(rawImages) {
    if (!Array.isArray(rawImages)) return [];
    return rawImages
      .filter((im) => im && typeof im === 'object' && isSafeImageSrc(im.src))
      .map((im) => ({
        ...im,
        id: typeof im.id === 'string' && im.id.trim() ? im.id : ('img_' + Math.random().toString(36).slice(2, 10)),
        width: Math.min(2400, Math.max(40, Number(im.width) || 240)),
        height: Number(im.height) > 0 ? Math.min(2400, Math.max(40, Number(im.height))) : 0,
        radius: Math.min(120, Math.max(0, Number(im.radius) || 0)),
        borderWidth: Math.min(20, Math.max(0, Number(im.borderWidth) || 0)),
        borderColor: sanitizeColor(im.borderColor, '#4f46e5'),
        fit: (im.fit === 'cover' || im.fit === 'fill') ? im.fit : 'contain'
      }));
  }

  function normalizeSketchList(rawSketches) {
    if (!Array.isArray(rawSketches)) return [];
    return rawSketches
      .filter((sk) => sk && typeof sk === 'object' && (!sk.dataUrl || isSafeImageSrc(sk.dataUrl)))
      .map((sk) => ({
        ...sk,
        id: typeof sk.id === 'string' && sk.id.trim() ? sk.id : ('sk_' + Math.random().toString(36).slice(2, 10)),
        dataUrl: sk.dataUrl || '',
        penColor: sanitizeColor(sk.penColor, '#4f46e5'),
        penSize: Math.min(14, Math.max(1, Number(sk.penSize) || 3))
      }));
  }

  function normalizeAudioList(rawAudios) {
    if (!Array.isArray(rawAudios)) return [];
    return rawAudios
      .filter((aud) => aud && typeof aud === 'object' && isSafeAudioSrc(aud.src))
      .map((aud) => ({
        ...aud,
        id: typeof aud.id === 'string' && aud.id.trim() ? aud.id : ('aud_' + Math.random().toString(36).slice(2, 10)),
        src: aud.src.trim()
      }));
  }

  function normalizeImportedTemplate(tpl) {
    const { shapes: _dropShapes, ...rest } = tpl;
    return {
      ...rest,
      id: typeof tpl.id === 'string' ? tpl.id : ('tpl_' + Math.random().toString(36).slice(2, 10)),
      title: typeof tpl.title === 'string' ? tpl.title : 'Template',
      isGroup: !!(tpl.isGroup || tpl.isSection),
      isSection: false,
      html: sanitizeHtml(typeof tpl.html === 'string' ? tpl.html : ''),
      tables: normalizeTableList(tpl.tables),
      images: normalizeImageList(tpl.images),
      sketches: normalizeSketchList(tpl.sketches),
      bgColor: sanitizeColor(tpl.bgColor, ''),
      textColor: sanitizeColor(tpl.textColor, ''),
      borderColor: sanitizeColor(tpl.borderColor, ''),
      highlightColor: sanitizeColor(tpl.highlightColor, ''),
      borderWidth: Math.min(20, Math.max(0, Number(tpl.borderWidth ?? 2) || 0))
    };
  }

  function normalizeImportedCanvas(rc) {
    const blocks = rc.blocks
      .filter((b) => b && typeof b === 'object' && typeof b.id === 'string' && b.id.trim())
      .map((b) => {
        const { shapes: _dropShapes, ...restB } = b;
        return {
          ...restB,
          x: Number.isFinite(Number(b.x)) ? Number(b.x) : 40,
          y: Number.isFinite(Number(b.y)) ? Number(b.y) : 80,
          width: b.width === 'auto' ? 'auto' : (Number.isFinite(Number(b.width)) ? Math.min(2400, Math.max(160, Number(b.width))) : 300),
          height: b.height === 'auto' ? 'auto' : (Number.isFinite(Number(b.height)) ? Math.min(2400, Math.max(90, Number(b.height))) : 'auto'),
          title: typeof b.title === 'string' ? b.title : '',
          html: sanitizeHtml(typeof b.html === 'string' ? b.html : ''),
          tables: normalizeTableList(b.tables),
          images: normalizeImageList(b.images),
          audios: normalizeAudioList(b.audios),
          sketches: normalizeSketchList(b.sketches),
          bgColor: sanitizeColor(b.bgColor, ''),
          textColor: sanitizeColor(b.textColor, ''),
          borderColor: sanitizeColor(b.borderColor, ''),
          highlightColor: sanitizeColor(b.highlightColor, ''),
          borderWidth: Math.min(20, Math.max(0, Number(b.borderWidth ?? 2) || 0)),
          isGroup: !!(b.isGroup || b.isSection),
          isSection: false,
          groupLayout: (b.groupLayout === 'column' || b.groupLayout === 'grid') ? b.groupLayout : 'free',
          parentGroupId: typeof b.parentGroupId === 'string' ? b.parentGroupId : null
        };
      });

    const validSides = new Set(['top', 'right', 'bottom', 'left']);
    const connections = Array.isArray(rc.connections)
      ? rc.connections
        .filter((cn) => cn && typeof cn === 'object' && cn.from && cn.to && typeof cn.from.blockId === 'string' && typeof cn.to.blockId === 'string')
        .map((cn) => ({
          ...cn,
          id: (typeof cn.id === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(cn.id)) ? cn.id : ('cn_' + Math.random().toString(36).slice(2, 10)),
          from: { blockId: cn.from.blockId, side: validSides.has(cn.from.side) ? cn.from.side : 'right' },
          to: { blockId: cn.to.blockId, side: validSides.has(cn.to.side) ? cn.to.side : 'left' },
          curved: cn.curved !== false,
          style: (cn.style === 'dashed' || cn.style === 'dotted') ? cn.style : 'solid',
          thickness: Math.min(10, Math.max(1, Number(cn.thickness) || 2)),
          arrow: cn.arrow !== false,
          color: sanitizeColor(cn.color, '#4f46e5'),
          label: typeof cn.label === 'string' ? cn.label : '',
          bendOffset: (cn.bendOffset && typeof cn.bendOffset === 'object')
            ? { x: Number(cn.bendOffset.x) || 0, y: Number(cn.bendOffset.y) || 0 }
            : { x: 0, y: 0 }
        }))
      : [];

    let safeIcon = { type: 'char', value: 'G', bg: '#4f46e5' };
    if (rc.icon && typeof rc.icon === 'object') {
      const safeBg = sanitizeColor(rc.icon.bg, '#4f46e5');
      if (rc.icon.type === 'image' && isSafeImageSrc(rc.icon.value)) {
        safeIcon = { type: 'image', value: rc.icon.value.trim() };
      } else if (rc.icon.type === 'color') {
        safeIcon = { type: 'color', bg: safeBg };
      } else {
        safeIcon = { type: 'char', value: typeof rc.icon.value === 'string' && rc.icon.value ? rc.icon.value.slice(0, 2) : 'G', bg: safeBg };
      }
    }

    return {
      ...rc,
      name: typeof rc.name === 'string' && rc.name.trim() ? rc.name : 'Untitled Canvas',
      icon: safeIcon,
      viewport: (rc.viewport && typeof rc.viewport === 'object')
        ? { x: Number(rc.viewport.x) || 0, y: Number(rc.viewport.y) || 0, zoom: Math.min(3, Math.max(0.2, Number(rc.viewport.zoom) || 1)) }
        : { x: 0, y: 0, zoom: 1 },
      blocks,
      connections
    };
  }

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
        const importedState = parsed && (parsed.state || parsed);
        if (!importedState || !Array.isArray(importedState.canvases)) throw new Error('Invalid');
        const validCanvases = importedState.canvases.map((rc) => {
          if (!rc || typeof rc !== 'object' || typeof rc.id !== 'string' || !rc.id.trim() || !Array.isArray(rc.blocks)) {
            throw new Error('Invalid canvas entry');
          }
          return normalizeImportedCanvas(rc);
        });
        const validTemplates = Array.isArray(importedState.customTemplates)
          ? importedState.customTemplates
            .filter((tpl) => tpl && typeof tpl === 'object' && typeof tpl.id === 'string')
            .map(normalizeImportedTemplate)
          : [];

        validCanvases.forEach((rc) => {
          const idx = state.canvases.findIndex((c) => c.id === rc.id);
          if (idx === -1) state.canvases.unshift(rc);
          else if ((rc.updatedAt || 0) >= (state.canvases[idx].updatedAt || 0)) state.canvases[idx] = rc;
        });
        state.customTemplates = state.customTemplates || [];
        validTemplates.forEach((tpl) => {
          if (!state.customTemplates.some((x) => x.id === tpl.id)) state.customTemplates.push(tpl);
        });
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

  // === 9. МАРШРУТИЗАЦІЯ ЗВ'ЯЗКІВ В ОБХІД БЛОКІВ ===
  function segIntersectsRect(ax, ay, bx, by, r) {
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dy = by - ay;
    const clip = (p, q) => {
      if (Math.abs(p) < 1e-9) return q >= 0;
      const t = q / p;
      if (p < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
      return true;
    };
    if (!clip(-dx, ax - r.x1)) return false;
    if (!clip(dx, r.x2 - ax)) return false;
    if (!clip(-dy, ay - r.y1)) return false;
    if (!clip(dy, r.y2 - ay)) return false;
    return t1 > t0 + 1e-4;
  }

  function pointInRect(px, py, r) {
    return px > r.x1 && px < r.x2 && py > r.y1 && py < r.y2;
  }

  function cubicPoint(p1, c1, c2, p2, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * mt * p1.x + 3 * mt * mt * t * c1.x + 3 * mt * t * t * c2.x + t * t * t * p2.x,
      y: mt * mt * mt * p1.y + 3 * mt * mt * t * c1.y + 3 * mt * t * t * c2.y + t * t * t * p2.y
    };
  }

  function routeOrthogonalAStar(s1, s2, n1, n2, rects, boundPad = 48) {
    const xsRaw = [s1.x, s2.x];
    const ysRaw = [s1.y, s2.y];
    let minX = Math.min(s1.x, s2.x), maxX = Math.max(s1.x, s2.x);
    let minY = Math.min(s1.y, s2.y), maxY = Math.max(s1.y, s2.y);
    rects.forEach((r) => {
      xsRaw.push(r.x1, r.x2);
      ysRaw.push(r.y1, r.y2);
      minX = Math.min(minX, r.x1); maxX = Math.max(maxX, r.x2);
      minY = Math.min(minY, r.y1); maxY = Math.max(maxY, r.y2);
    });
    xsRaw.push(minX - boundPad, maxX + boundPad);
    ysRaw.push(minY - boundPad, maxY + boundPad);

    const dedupSort = (arr) => {
      const sorted = arr.slice().sort((a, b) => a - b);
      const out = [];
      for (const v of sorted) {
        if (!out.length || Math.abs(v - out[out.length - 1]) > 0.75) out.push(v);
      }
      return out;
    };
    const xs = dedupSort(xsRaw);
    const ys = dedupSort(ysRaw);

    const nearestIdx = (arr, val) => {
      let best = 0, bestD = Infinity;
      for (let i = 0; i < arr.length; i++) {
        const d = Math.abs(arr[i] - val);
        if (d < bestD) { bestD = d; best = i; }
      }
      return best;
    };

    const sx = nearestIdx(xs, s1.x), sy = nearestIdx(ys, s1.y);
    const tx = nearestIdx(xs, s2.x), ty = nearestIdx(ys, s2.y);
    if (sx === tx && sy === ty) return [s1, s2];

    const edgeBlocked = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      for (let i = 0; i < rects.length; i++) {
        if (pointInRect(mx, my, rects[i])) return true;
        if (segIntersectsRect(x1, y1, x2, y2, rects[i])) {
          // Allow grazing strictly along obstacle boundary; block strict interior crossings
          const r = rects[i];
          if (x1 === x2 && x1 > r.x1 + 0.5 && x1 < r.x2 - 0.5 && Math.max(y1, y2) > r.y1 + 0.5 && Math.min(y1, y2) < r.y2 - 0.5) return true;
          if (y1 === y2 && y1 > r.y1 + 0.5 && y1 < r.y2 - 0.5 && Math.max(x1, x2) > r.x1 + 0.5 && Math.min(x1, x2) < r.x2 - 0.5) return true;
        }
      }
      return false;
    };

    const W = xs.length, H = ys.length;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const startDir = n1[0] > 0 ? 0 : n1[0] < 0 ? 1 : n1[1] > 0 ? 2 : 3;
    const endDir = n2[0] > 0 ? 1 : n2[0] < 0 ? 0 : n2[1] > 0 ? 3 : 2;
    const keyOf = (ix, iy, d) => ((iy * W + ix) << 2) | d;

    const gScore = new Map();
    const cameFrom = new Map();
    const open = [];
    const hFn = (ix, iy) => Math.abs(xs[ix] - xs[tx]) + Math.abs(ys[iy] - ys[ty]);

    for (let d = 0; d < 4; d++) {
      const k = keyOf(sx, sy, d);
      const initPen = d === startDir ? 0 : 18;
      gScore.set(k, initPen);
      open.push({ ix: sx, iy: sy, d, g: initPen, f: initPen + hFn(sx, sy) });
    }

    let bestEndKey = null;
    let bestEndCost = Infinity;
    let iter = 0;
    const maxIter = Math.max(1500, W * H * 6);

    while (open.length && iter++ < maxIter) {
      let minIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[minIdx].f) minIdx = i;
      }
      const cur = open.splice(minIdx, 1)[0];
      const curKey = keyOf(cur.ix, cur.iy, cur.d);
      if (cur.g > (gScore.get(curKey) ?? Infinity)) continue;
      if (cur.ix === tx && cur.iy === ty) {
        const finalCost = cur.g + (cur.d === endDir ? 0 : 18);
        if (finalCost < bestEndCost) {
          bestEndCost = finalCost;
          bestEndKey = curKey;
        }
        continue;
      }
      if (cur.f >= bestEndCost) break;

      for (let nd = 0; nd < 4; nd++) {
        const nx = cur.ix + dirs[nd][0], ny = cur.iy + dirs[nd][1];
        if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
        if (edgeBlocked(xs[cur.ix], ys[cur.iy], xs[nx], ys[ny])) continue;
        const stepDist = Math.abs(xs[nx] - xs[cur.ix]) + Math.abs(ys[ny] - ys[cur.iy]);
        const turnCost = nd === cur.d ? 0 : ((dirs[nd][0] === -dirs[cur.d][0] && dirs[nd][1] === -dirs[cur.d][1]) ? 90 : 34);
        const ng = cur.g + stepDist + turnCost;
        const nKey = keyOf(nx, ny, nd);
        if (ng < (gScore.get(nKey) ?? Infinity)) {
          gScore.set(nKey, ng);
          cameFrom.set(nKey, { k: curKey, ix: cur.ix, iy: cur.iy });
          open.push({ ix: nx, iy: ny, d: nd, g: ng, f: ng + hFn(nx, ny) });
        }
      }
    }

    if (bestEndKey === null) return null;
    const rev = [];
    let traceKey = bestEndKey;
    rev.push({ x: xs[tx], y: ys[ty] });
    while (cameFrom.has(traceKey)) {
      const prev = cameFrom.get(traceKey);
      rev.push({ x: xs[prev.ix], y: ys[prev.iy] });
      traceKey = prev.k;
    }
    rev.reverse();
    rev[0] = { x: s1.x, y: s1.y };
    rev[rev.length - 1] = { x: s2.x, y: s2.y };
    return rev;
  }

  function computeConnectionRoute(opts) {
    const {
      p1, side1, fromRect,
      p2: rawP2, side2, toRect,
      obstacles = [],
      curved = true,
      bendOffset = { x: 0, y: 0 },
      offsetX = 0,
      offsetY = 0,
      endPullback = 0
    } = opts || {};
    if (!p1 || !rawP2) return { d: '', lx: 0, ly: 0, pts: [] };

    const NORM = { top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] };
    const n1 = NORM[side1] || [1, 0];
    const n2 = NORM[side2] || [-1, 0];
    const rawDx = rawP2.x - p1.x, rawDy = rawP2.y - p1.y;
    const rawDist = Math.hypot(rawDx, rawDy);

    const thirdPartyStrict = [];
    const selfInnerRects = [];
    obstacles.forEach((o) => {
      if (!o || o.w <= 0 || o.h <= 0) return;
      if ((fromRect && o.id === fromRect.id) || (toRect && o.id === toRect.id)) {
        selfInnerRects.push({ x1: o.x + 1.5, y1: o.y + 1.5, x2: o.x + o.w - 1.5, y2: o.y + o.h - 1.5 });
      } else {
        thirdPartyStrict.push({ x1: o.x - 5, y1: o.y - 5, x2: o.x + o.w + 5, y2: o.y + o.h + 5 });
      }
    });

    const isLineBlocked = (ax, ay, bx, by, tpRects, sRects) => {
      for (let i = 0; i < tpRects.length; i++) {
        if (segIntersectsRect(ax, ay, bx, by, tpRects[i])) return true;
      }
      for (let i = 0; i < sRects.length; i++) {
        if (segIntersectsRect(ax, ay, bx, by, sRects[i])) return true;
      }
      return false;
    };

    const boX = bendOffset?.x || 0;
    const boY = bendOffset?.y || 0;
    const reqPb = Math.max(0, Number(endPullback) || 0);
    let p2 = rawP2;
    if (reqPb > 0 && rawDist > 8) {
      const maxPb = Math.min(reqPb, rawDist * 0.35);
      if (!curved && !isLineBlocked(p1.x, p1.y, rawP2.x, rawP2.y, thirdPartyStrict, selfInnerRects)) {
        p2 = { x: rawP2.x - (rawDx / rawDist) * maxPb, y: rawP2.y - (rawDy / rawDist) * maxPb };
      } else {
        for (const scale of [1, 0.55, 0.25]) {
          const cand = { x: rawP2.x + n2[0] * maxPb * scale, y: rawP2.y + n2[1] * maxPb * scale };
          if (!thirdPartyStrict.some((r) => pointInRect(cand.x, cand.y, r))) {
            p2 = cand;
            break;
          }
        }
      }
    }
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy);

    if (curved) {
      const handle = Math.max(46, Math.min(185, dist * 0.45));
      const c1 = { x: p1.x + n1[0] * handle + boX * 0.65, y: p1.y + n1[1] * handle + boY * 0.65 };
      const c2 = { x: p2.x + n2[0] * handle + boX * 0.65, y: p2.y + n2[1] * handle + boY * 0.65 };
      let blocked = false;
      let prevPt = p1;
      const STEPS = 28;
      for (let i = 1; i <= STEPS; i++) {
        const t = i / STEPS;
        const pt = i === STEPS ? p2 : cubicPoint(p1, c1, c2, p2, t);
        for (let k = 0; k < thirdPartyStrict.length; k++) {
          if (pointInRect(pt.x, pt.y, thirdPartyStrict[k]) || segIntersectsRect(prevPt.x, prevPt.y, pt.x, pt.y, thirdPartyStrict[k])) {
            blocked = true; break;
          }
        }
        if (blocked) break;
        if (i > 1 && i < STEPS - 1) {
          for (let k = 0; k < selfInnerRects.length; k++) {
            if (pointInRect(pt.x, pt.y, selfInnerRects[k]) || segIntersectsRect(prevPt.x, prevPt.y, pt.x, pt.y, selfInnerRects[k])) {
              blocked = true; break;
            }
          }
        }
        if (blocked) break;
        prevPt = pt;
      }
      if (!blocked) {
        const mid = cubicPoint(p1, c1, c2, p2, 0.5);
        return {
          d: `M ${p1.x + offsetX} ${p1.y + offsetY} C ${c1.x + offsetX} ${c1.y + offsetY}, ${c2.x + offsetX} ${c2.y + offsetY}, ${p2.x + offsetX} ${p2.y + offsetY}`,
          lx: mid.x + offsetX,
          ly: mid.y + offsetY,
          pts: [p1, c1, c2, rawP2],
          isDirectBezier: true
        };
      }
    } else {
      if (!isLineBlocked(p1.x, p1.y, rawP2.x, rawP2.y, thirdPartyStrict, selfInnerRects)) {
        return {
          d: `M ${p1.x + offsetX} ${p1.y + offsetY} L ${p2.x + offsetX} ${p2.y + offsetY}`,
          lx: (p1.x + p2.x) / 2 + offsetX,
          ly: (p1.y + p2.y) / 2 + offsetY,
          pts: [p1, rawP2],
          isDirectBezier: false
        };
      }
    }

    // Obstacle-avoiding route via Hanan grid A*
    const pickSafeStub = (p, n) => {
      const targetLen = Math.min(20, Math.max(8, dist * 0.35));
      const candidates = [targetLen, 14, 10, 6];
      for (const len of candidates) {
        const cand = { x: p.x + n[0] * len, y: p.y + n[1] * len };
        const hitsThird = thirdPartyStrict.some((r) => pointInRect(cand.x, cand.y, r));
        const hitsSelf = selfInnerRects.some((r) => pointInRect(cand.x, cand.y, r));
        if (!hitsThird && !hitsSelf) return cand;
      }
      return { x: p.x + n[0] * 6, y: p.y + n[1] * 6 };
    };

    const s1 = pickSafeStub(p1, n1);
    const s2 = pickSafeStub(p2, n2);

    const buildPaddedObstacles = (tpPad, selfPad) => {
      const list = [];
      obstacles.forEach((o) => {
        if (!o || o.w <= 0 || o.h <= 0) return;
        const isSelf = (fromRect && o.id === fromRect.id) || (toRect && o.id === toRect.id);
        const pad = isSelf ? selfPad : tpPad;
        const rect = { x1: o.x - pad, y1: o.y - pad, x2: o.x + o.w + pad, y2: o.y + o.h + pad };
        // Never enclose s1 or s2 inside an obstacle box
        if (pointInRect(s1.x, s1.y, rect) || pointInRect(s2.x, s2.y, rect)) {
          const tight = { x1: o.x + (isSelf ? 1 : -3), y1: o.y + (isSelf ? 1 : -3), x2: o.x + o.w - (isSelf ? 1 : -3), y2: o.y + o.h - (isSelf ? 1 : -3) };
          if (!pointInRect(s1.x, s1.y, tight) && !pointInRect(s2.x, s2.y, tight)) list.push(tight);
        } else {
          list.push(rect);
        }
      });
      return list;
    };

    let routedObs = buildPaddedObstacles(12, 10);
    let midPts = routeOrthogonalAStar(s1, s2, n1, n2, routedObs, 42);
    if (!midPts) {
      routedObs = buildPaddedObstacles(4, 3);
      midPts = routeOrthogonalAStar(s1, s2, n1, n2, routedObs, 36);
    }
    if (!midPts) midPts = [s1, s2];

    const simplifyPts = (arr) => {
      const dedup = [];
      for (const pt of arr) {
        if (!dedup.length || Math.hypot(pt.x - dedup[dedup.length - 1].x, pt.y - dedup[dedup.length - 1].y) > 1) {
          dedup.push(pt);
        }
      }
      if (dedup.length <= 2) return dedup;
      const clean = [dedup[0]];
      for (let i = 1; i < dedup.length - 1; i++) {
        const a = clean[clean.length - 1], b = dedup[i], c = dedup[i + 1];
        const cross = Math.abs((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x));
        if (cross > 0.5) clean.push(b);
      }
      clean.push(dedup[dedup.length - 1]);
      return clean;
    };

    let pts = simplifyPts([p1, ...midPts, p2]);

    // Line-of-sight string-pulling on interior waypoints (keeps p1->s1 and s2->p2 port alignment)
    if (curved && pts.length > 4) {
      const checkObs = routedObs.length ? routedObs : thirdPartyStrict;
      const pulled = [pts[0], pts[1]];
      let i = 1;
      while (i < pts.length - 2) {
        let furthest = i + 1;
        for (let j = pts.length - 2; j > i + 1; j--) {
          if (!isLineBlocked(pts[i].x, pts[i].y, pts[j].x, pts[j].y, checkObs, selfInnerRects)) {
            furthest = j;
            break;
          }
        }
        pulled.push(pts[furthest]);
        i = furthest;
      }
      pulled.push(pts[pts.length - 1]);
      pts = simplifyPts(pulled);
    }

    // Build SVG path
    let d = `M ${pts[0].x + offsetX} ${pts[0].y + offsetY}`;
    const cornerRadius = curved ? 28 : 4;
    if (pts.length === 2) {
      d += ` L ${pts[1].x + offsetX} ${pts[1].y + offsetY}`;
    } else {
      for (let i = 1; i < pts.length - 1; i++) {
        const prev = pts[i - 1], cur = pts[i], next = pts[i + 1];
        const len1 = Math.hypot(cur.x - prev.x, cur.y - prev.y);
        const len2 = Math.hypot(next.x - cur.x, next.y - cur.y);
        const r = Math.min(cornerRadius, len1 * 0.45, len2 * 0.45);
        if (r >= 2) {
          const ux1 = (cur.x - prev.x) / len1, uy1 = (cur.y - prev.y) / len1;
          const ux2 = (next.x - cur.x) / len2, uy2 = (next.y - cur.y) / len2;
          const pInX = cur.x - ux1 * r + offsetX, pInY = cur.y - uy1 * r + offsetY;
          const pOutX = cur.x + ux2 * r + offsetX, pOutY = cur.y + uy2 * r + offsetY;
          d += ` L ${pInX} ${pInY} Q ${cur.x + offsetX} ${cur.y + offsetY} ${pOutX} ${pOutY}`;
        } else {
          d += ` L ${cur.x + offsetX} ${cur.y + offsetY}`;
        }
      }
      const last = pts[pts.length - 1];
      d += ` L ${last.x + offsetX} ${last.y + offsetY}`;
    }

    // Place label at midpoint of the longest clear segment
    let bestSegIdx = 0, bestSegLen = -1;
    for (let i = 0; i < pts.length - 1; i++) {
      const segLen = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
      if (segLen > bestSegLen) {
        bestSegLen = segLen;
        bestSegIdx = i;
      }
    }
    const lx = (pts[bestSegIdx].x + pts[bestSegIdx + 1].x) / 2 + offsetX;
    const ly = (pts[bestSegIdx].y + pts[bestSegIdx + 1].y) / 2 + offsetY;

    return { d, lx, ly, pts, isDirectBezier: false };
  }

  return {
    isSafeImageSrc,
    isSafeAudioSrc,
    isSafeCssColor,
    sanitizeColor,
    sanitizeHtml,
    saveDataUrlOrText,
    readImageAsOptimizedDataUrl,
    computeSmartGuides,
    clearSmartGuides,
    computeConnectionRoute,
    handleMarkdownShortcut,
    getBacklinksForBlock,
    toggleVoiceRecord,
    createAudioElement,
    createSketchElement,
    normalizeImportedTemplate,
    normalizeImportedCanvas,
    exportBackup,
    importBackupFile,
    consumeAndroidShare
  };
})();