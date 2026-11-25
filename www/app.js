(() => {
  'use strict';

  const F = () => window.GrimoireFeatures;
  const FALLBACK_SVG = `<svg viewBox="0 0 120 120" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M44 10c4 10 2 22-4 30 6-4 13-6 20-6s14 2 20 6c-6-8-8-20-4-30 12 12 16 28 8 42 12 0 24 6 32 14-12 6-24 8-34 5-4 8-10 14-12 20 3 6 8 10 14 13l-14 4-10 10-10-10-14-4c6-3 11-7 14-13-2-6-8-12-12-20-10 3-22 1-34-5 8-8 20-14 32-14-8-14-4-30 8-42zm-3 44l-5 9 5 9 5-9-5-9zm38 0l-5 9 5 9 5-9-5-9z" fill-rule="evenodd"/></svg>`;

  const RAINBOW_PALETTE = [
    '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6',
    '#fda4af', '#fdba74', '#fde047', '#86efac', '#67e8f9', '#93c5fd', '#c4b5fd',
    '#fecdd3', '#ffedd5', '#fef9c3', '#dcfce7', '#cffafe', '#dbeafe', '#ede9fe',
    '#991b1b', '#9a3412', '#854d0e', '#166534', '#155e75', '#1e40af', '#5b21b6',
    '#ffffff', '#111827'
  ];

  const SVG_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  const ICON_SVG = {
    drag: `<svg ${SVG_ATTR} width="16" height="16"><line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/></svg>`,
    lock: `<svg ${SVG_ATTR} width="15" height="15"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    unlock: `<svg ${SVG_ATTR} width="15" height="15"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/></svg>`,
    chevDown: `<svg ${SVG_ATTR} width="15" height="15"><polyline points="6 9 12 15 18 9"/></svg>`,
    chevRight: `<svg ${SVG_ATTR} width="15" height="15"><polyline points="9 6 15 12 9 18"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><circle cx="12" cy="5.5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="18.5" r="1.6"/></svg>`,
    rename: `<svg ${SVG_ATTR} width="16" height="16"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    iconEdit: `<svg ${SVG_ATTR} width="16" height="16"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>`,
    dup: `<svg ${SVG_ATTR} width="16" height="16"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    del: `<svg ${SVG_ATTR} width="16" height="16"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`
  };

  const TOOL_ICONS_SVG = {
    home: `<svg ${SVG_ATTR} width="18" height="18"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
    newBlock: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`,
    shapes: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="10" width="10" height="10" rx="2"/><circle cx="15.5" cy="8.5" r="5"/></svg>`,
    table: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>`,
    connect: `<svg ${SVG_ATTR} width="18" height="18"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M8.5 15.5L15.5 8.5M12 6h6v6"/></svg>`,
    image: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-4 4-3-3-6 6"/></svg>`,
    templates: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>`,
    paperclip: `<svg ${SVG_ATTR} width="18" height="18"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
    theme: `<svg ${SVG_ATTR} width="18" height="18"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    locate: `<svg ${SVG_ATTR} width="18" height="18"><path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>`,
    zoom: `<svg ${SVG_ATTR} width="18" height="18"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>`,
    export: `<svg ${SVG_ATTR} width="18" height="18"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  const idb = {
    open() {
      return new Promise((res, rej) => {
        const req = indexedDB.open('grimoire_db', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('state');
        req.onsuccess = () => res(req.result);
        req.onerror = () => rej(req.error);
      });
    },
    async get(key) {
      try {
        const db = await this.open();
        return await new Promise((res, rej) => {
          const r = db.transaction('state', 'readonly').objectStore('state').get(key);
          r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
        });
      } catch { const raw = localStorage.getItem('grimoire_' + key); return raw ? JSON.parse(raw) : null; }
    },
    async set(key, val) {
      try {
        const db = await this.open();
        await new Promise((res, rej) => {
          const tx = db.transaction('state', 'readwrite');
          tx.objectStore('state').put(val, key);
          tx.oncomplete = res; tx.onerror = () => rej(tx.error);
        });
      } catch { localStorage.setItem('grimoire_' + key, JSON.stringify(val)); }
    }
  };

  let state = { lang: 'en', theme: 'light', canvases: [], customTemplates: [], driveClientId: '' };
  let activeCanvasId = null, selectedBlockId = null, multiSelectedIds = new Set();
  let connectMode = false, connectSource = null, activeShapeDrawTool = null, selectedShapeCtx = null;
  let savedSelectionRange = null, logoTransparentDataUrl = null;
  let undoStack = [], redoStack = [], saveTimer = null, undoInputTimer = null, driveToken = null, cameraAnimRaf = null;
  const mediaVault = new Map();
  const newlySpawnedBlockIds = new Set();

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));
  const uid = () => 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const t = (k) => (window.GRIMOIRE_I18N[state.lang] || window.GRIMOIRE_I18N.en)[k] || k;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const escHtml = (str) => String(str ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const nowStr = () => new Date().toLocaleString(
    state.lang === 'uk' ? 'uk-UA' : state.lang === 'ja' ? 'ja-JP' : state.lang === 'es' ? 'es-ES' : 'en-US',
    { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
  );
  const getActiveCanvas = () => state.canvases.find((c) => c.id === activeCanvasId) || null;

  function showToast(msg) {
    $$('.grimoire-toast').forEach((n) => n.remove());
    const toast = document.createElement('div');
    toast.className = 'grimoire-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  // === ЛОГОТИП ===
  function loadLogoAsset() {
    return new Promise((resolve) => {
      const img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
          const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
          const d = ctx.getImageData(0, 0, c.width, c.height);
          for (let i = 0; i < d.data.length; i += 4) if (d.data[i] > 225 && d.data[i + 1] > 225 && d.data[i + 2] > 225) d.data[i + 3] = 0;
          ctx.putImageData(d, 0, 0);
          logoTransparentDataUrl = c.toDataURL('image/png');
        } catch { logoTransparentDataUrl = './logo.png'; }
        renderLogoEverywhere(); resolve();
      };
      img.onerror = () => { logoTransparentDataUrl = null; renderLogoEverywhere(); resolve(); };
      img.src = './logo.png';
    });
  }

  function renderLogoEverywhere() {
    const html = logoTransparentDataUrl ? `<img src="${logoTransparentDataUrl}" alt="Grimoire">` : FALLBACK_SVG;
    $('#splash-logo-wrap').innerHTML = html; $('#menu-brand-logo').innerHTML = html; $('#tb-home').innerHTML = html;
  }

  // === СТАРТОВІ БЛОКИ ===
  function buildStarterContent(key) {
    const dict = window.GRIMOIRE_I18N[state.lang] || window.GRIMOIRE_I18N.en;
    if (key === 'welcome') return { title: dict.starterWelcomeTitle, html: `<p>${escHtml(dict.starterWelcomeBody)}</p>` };
    if (key === 'desc') return { title: dict.starterDescTitle, html: `<p>${escHtml(dict.starterDescBody)}</p>` };
    if (key === 'hotkeys') return { title: dict.starterHotkeysTitle, html: '', table: { gridColor: '#9ca3af', rows: [[dict.hkAction, dict.hkKey], ...dict.hotkeysRows], readOnlyHeader: true } };
    if (key === 'tools') {
      const keys = ['home', 'newBlock', 'shapes', 'table', 'connect', 'image', 'templates', 'paperclip', 'theme', 'locate', 'zoom', 'export'];
      return { title: dict.starterToolsTitle, html: '', table: { gridColor: '#9ca3af', rows: [[dict.toolColIcon, dict.toolColDesc], ...keys.map((k) => [TOOL_ICONS_SVG[k], dict.toolsDesc[k]])], hasHtmlCells: true } };
    }
    return { title: 'Note', html: '' };
  }

  function createStarterBlocks() {
    return [{ key: 'welcome', x: 40, y: 84, w: 320 }, { key: 'desc', x: 390, y: 84, w: 360 }, { key: 'hotkeys', x: 40, y: 280, w: 350 }, { key: 'tools', x: 420, y: 280, w: 430 }].map((s) => {
      const c = buildStarterContent(s.key);
      return { id: uid(), starterKey: s.key, edited: false, locked: false, collapsed: false, isSection: false, zIndex: 10, x: s.x, y: s.y, width: s.w, height: 'auto', title: c.title, html: c.html, tables: c.table ? [{ id: uid(), ...c.table }] : [], images: [], shapes: [], audios: [], sketches: [], bgColor: '', textColor: '', borderColor: '', borderWidth: 2, updatedAt: nowStr() };
    });
  }

  function refreshUntouchedStarterBlocks() {
    state.canvases.forEach((canvas) => canvas.blocks.forEach((b) => {
      if (b.starterKey && !b.edited) {
        const c = buildStarterContent(b.starterKey); b.title = c.title; b.html = c.html;
        if (c.table) b.tables = [{ id: b.tables?.[0]?.id || uid(), ...c.table }];
      }
    }));
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang; $('#lang-select').value = state.lang;
    $('#splash-sub').textContent = t('splashSub'); $('#splash-ver').textContent = t('splashVer'); $('#menu-subtitle').textContent = t('subtitle');
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    refreshUntouchedStarterBlocks(); renderCanvasList();
    if (activeCanvasId) renderWorkspace();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = state.theme === 'dark' ? '#121418' : '#f4f5f7';
  }

  function persistState(immediate = false) {
    const c = getActiveCanvas(); if (c) c.updatedAt = Date.now();
    clearTimeout(saveTimer);
    if (immediate) { idb.set('app_state', state); return; }
    saveTimer = setTimeout(() => idb.set('app_state', state), 250);
  }

  // === ЕКОНОМНИЙ UNDO / REDO (ДЕДУПЛІКАЦІЯ МЕДІА) ===
  function captureSnapshot(c) {
    return JSON.stringify({ blocks: c.blocks, connections: c.connections }, (k, v) => {
      if (typeof v === 'string' && v.startsWith('data:') && v.length > 1024) {
        const ref = 'ref_' + v.length + '_' + v.slice(-24);
        mediaVault.set(ref, v);
        return { __grimoireRef: ref };
      }
      return v;
    });
  }

  function restoreSnapshot(str) {
    return JSON.parse(str, (k, v) => (v && v.__grimoireRef ? (mediaVault.get(v.__grimoireRef) || '') : v));
  }

  function pushUndo() {
    const c = getActiveCanvas(); if (!c) return;
    undoStack.push(captureSnapshot(c));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
  }

  function pushUndoDebounced() {
    if (!undoInputTimer) pushUndo();
    clearTimeout(undoInputTimer);
    undoInputTimer = setTimeout(() => { undoInputTimer = null; }, 900);
  }

  function performUndo() {
    const c = getActiveCanvas(); if (!c || !undoStack.length) return;
    redoStack.push(captureSnapshot(c));
    const prev = restoreSnapshot(undoStack.pop());
    c.blocks = prev.blocks; c.connections = prev.connections;
    renderWorkspace(); persistState();
  }

  function performRedo() {
    const c = getActiveCanvas(); if (!c || !redoStack.length) return;
    undoStack.push(captureSnapshot(c));
    const next = restoreSnapshot(redoStack.pop());
    c.blocks = next.blocks; c.connections = next.connections;
    renderWorkspace(); persistState();
  }

  // === МЕНЮ ПОЛОТЕН ===
  function createCanvasObject(name) {
    return { id: uid(), name: name || t('untitledCanvas'), icon: { type: 'char', value: 'G', bg: '#4f46e5' }, viewport: { x: 0, y: 0, zoom: 1 }, blocks: createStarterBlocks(), connections: [], updatedAt: Date.now() };
  }

  function renderCanvasIconHTML(icon) {
    if (!icon) return `<div class="canvas-icon-circle" style="background:#4f46e5;color:#fff">G</div>`;
    if (icon.type === 'image' && icon.value) return `<div class="canvas-icon-circle"><img src="${icon.value}" alt=""></div>`;
    if (icon.type === 'color') return `<div class="canvas-icon-circle" style="background:${icon.bg || '#4f46e5'}"></div>`;
    return `<div class="canvas-icon-circle" style="background:${icon.bg || '#4f46e5'};color:#fff">${escHtml((icon.value || 'G').slice(0, 2))}</div>`;
  }

  function renderCanvasList() {
    const wrap = $('#canvas-list'); wrap.innerHTML = '';
    state.canvases.forEach((c) => {
      const card = document.createElement('div'); card.className = 'canvas-card';
      card.innerHTML = `${renderCanvasIconHTML(c.icon)}<div class="canvas-card-info"><div class="canvas-card-title"></div><div class="canvas-card-meta">${c.blocks.length} ${t('blocksCount')}</div></div><div class="canvas-card-actions"><button class="icon-mini-btn" data-act="rename" title="${t('rename')}">${ICON_SVG.rename}</button><button class="icon-mini-btn" data-act="icon" title="${t('icon')}">${ICON_SVG.iconEdit}</button><button class="icon-mini-btn" data-act="dup" title="${t('duplicate')}">${ICON_SVG.dup}</button><button class="icon-mini-btn" data-act="del" title="${t('delete')}">${ICON_SVG.del}</button></div>`;
      $('.canvas-card-title', card).textContent = c.name;
      card.onclick = (e) => {
        const btn = e.target.closest('.icon-mini-btn');
        if (!btn) { openCanvas(c.id); return; }
        e.stopPropagation();
        const act = btn.dataset.act;
        if (act === 'rename') openRenameDialog(c);
        else if (act === 'icon') openIconDialog(c);
        else if (act === 'dup') { const copy = JSON.parse(JSON.stringify(c)); copy.id = uid(); copy.name += ' (Copy)'; copy.updatedAt = Date.now(); state.canvases.unshift(copy); persistState(); renderCanvasList(); }
        else if (act === 'del') { state.canvases = state.canvases.filter((x) => x.id !== c.id); if (!state.canvases.length) state.canvases.push(createCanvasObject()); persistState(); renderCanvasList(); }
      };
      wrap.appendChild(card);
    });
  }

  function showDialog(html, onBind) {
    const dlg = $('#app-dialog'), card = $('#dialog-card');
    card.innerHTML = html; dlg.classList.remove('hidden');
    onBind(card, () => dlg.classList.add('hidden'));
  }

  function openRenameDialog(canvas) {
    showDialog(`<h3 style="margin:0">${t('rename')}</h3><input id="dlg-name" class="dialog-input"><div style="display:flex;justify-content:flex-end;gap:8px"><button id="dlg-cancel" class="ui-btn">${t('cancel')}</button><button id="dlg-ok" class="ui-btn primary">${t('save')}</button></div>`, (card, close) => {
      const inp = $('#dlg-name', card); inp.value = canvas.name; inp.focus();
      $('#dlg-cancel', card).onclick = close;
      $('#dlg-ok', card).onclick = () => { canvas.name = inp.value.trim() || canvas.name; persistState(); renderCanvasList(); close(); };
    });
  }

  function openIconDialog(canvas) {
    showDialog(`<h3 style="margin:0">${t('icon')}</h3><label>${t('iconSymbolLabel')}</label><input id="dlg-char" class="dialog-input" maxlength="2" value="${canvas.icon?.type==='char'?escHtml(canvas.icon.value):''}"><label>${t('iconBgLabel')}</label><div class="palette-grid" id="dlg-pal"></div><button id="dlg-img" class="ui-btn">${t('uploadImgBtn')}</button><div style="display:flex;justify-content:flex-end"><button id="dlg-close" class="ui-btn primary">${t('save')}</button></div>`, (card, close) => {
      const pal = $('#dlg-pal', card);
      RAINBOW_PALETTE.forEach((col) => {
        const sw = document.createElement('button'); sw.className = 'swatch'; sw.style.background = col;
        sw.onclick = () => { const ch = $('#dlg-char', card).value.trim(); canvas.icon = ch ? { type: 'char', value: ch, bg: col } : { type: 'color', bg: col }; persistState(); renderCanvasList(); };
        pal.appendChild(sw);
      });
      $('#dlg-img', card).onclick = () => {
        const inp = $('#hidden-icon-input');
        inp.onchange = (e) => {
          const file = e.target.files[0]; if (!file) return;
          const r = new FileReader(); r.onload = () => { canvas.icon = { type: 'image', value: r.result }; persistState(); renderCanvasList(); close(); }; r.readAsDataURL(file);
        };
        inp.click();
      };
      $('#dlg-close', card).onclick = () => { const ch = $('#dlg-char', card).value.trim(); if (ch) { canvas.icon = { type: 'char', value: ch, bg: canvas.icon?.bg || '#4f46e5' }; persistState(); renderCanvasList(); } close(); };
    });
  }

  // === КАМЕРА ===
  function stopCameraAnim() { if (cameraAnimRaf) { cancelAnimationFrame(cameraAnimRaf); cameraAnimRaf = null; } }
  function animateCameraTo(targetX, targetY, targetZoom) {
    stopCameraAnim(); const c = getActiveCanvas(); if (!c) return;
    const sx = c.viewport.x, sy = c.viewport.y, sz = c.viewport.zoom, start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / 260), ease = 1 - Math.pow(1 - p, 3);
      c.viewport.x = sx + (targetX - sx) * ease; c.viewport.y = sy + (targetY - sy) * ease; c.viewport.zoom = sz + (targetZoom - sz) * ease;
      applyViewportTransform();
      if (p < 1) cameraAnimRaf = requestAnimationFrame(step); else { cameraAnimRaf = null; persistState(); }
    };
    cameraAnimRaf = requestAnimationFrame(step);
  }

  function openCanvas(id) {
    stopCameraAnim(); activeCanvasId = id; selectedBlockId = null; multiSelectedIds.clear();
    undoStack = []; redoStack = []; connectMode = false; connectSource = null; activeShapeDrawTool = null;
    $('#tb-connect').classList.remove('active'); $('#tb-shapes').classList.remove('active');
    $('#workspace-view').classList.remove('connect-mode'); $('#multi-select-bar').classList.add('hidden');
    $('#menu-view').classList.add('hidden'); $('#workspace-view').classList.remove('hidden');
    const c = getActiveCanvas(); if (c && !c.viewport) c.viewport = { x: 0, y: 0, zoom: 1 };
    renderWorkspace();
  }

  function closeCanvasToMenu() {
    stopCameraAnim(); persistState(true); closeAllPopovers();
    $('#richtext-bar').classList.add('hidden'); $('#multi-select-bar').classList.add('hidden');
    activeCanvasId = null; $('#workspace-view').classList.add('hidden'); $('#menu-view').classList.remove('hidden');
    renderCanvasList();
  }

  function applyViewportTransform() {
    const c = getActiveCanvas(); if (!c) return;
    $('#canvas-world').style.transform = `translate3d(${c.viewport.x}px, ${c.viewport.y}px, 0) scale(${c.viewport.zoom})`;
    $('#tb-zoom-reset').textContent = Math.round(c.viewport.zoom * 100) + '%';
  }

  function zoomAt(factor, clientX, clientY, animate = false) {
    stopCameraAnim(); const c = getActiveCanvas(); if (!c) return;
    const oldZ = c.viewport.zoom, newZ = clamp(oldZ * factor, 0.2, 3), rect = $('#canvas-viewport').getBoundingClientRect();
    const cx = (clientX ?? rect.left + rect.width / 2) - rect.left, cy = (clientY ?? rect.top + rect.height / 2) - rect.top;
    const nx = cx - (cx - c.viewport.x) * (newZ / oldZ), ny = cy - (cy - c.viewport.y) * (newZ / oldZ);
    if (animate) animateCameraTo(nx, ny, newZ); else { c.viewport.x = nx; c.viewport.y = ny; c.viewport.zoom = newZ; applyViewportTransform(); persistState(); }
  }

  function screenToWorld(clientX, clientY) {
    const c = getActiveCanvas(), rect = $('#canvas-viewport').getBoundingClientRect();
    return { x: (clientX - rect.left - c.viewport.x) / c.viewport.zoom, y: (clientY - rect.top - c.viewport.y) / c.viewport.zoom };
  }

  function updateMultiSelectBar() {
    const bar = $('#multi-select-bar');
    if (multiSelectedIds.size < 2) { bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    bar.innerHTML = `<b>${multiSelectedIds.size} ${t('multiSelected')}</b><button class="ui-btn small" id="ms-al-l">${t('alignLeft')}</button><button class="ui-btn small" id="ms-al-t">${t('alignTop')}</button><input type="color" id="ms-col" class="rt-color" value="#ffffff" title="${t('blockBg')}"><button class="ui-btn small" id="ms-dup">${t('duplicate')}</button><button class="ui-btn small danger" id="ms-del">${t('delete')}</button>`;
    const c = getActiveCanvas(), getSel = () => c.blocks.filter((b) => multiSelectedIds.has(b.id));
    $('#ms-al-l', bar).onclick = () => { pushUndo(); const bs = getSel(), mx = Math.min(...bs.map((b) => b.x)); bs.forEach((b) => { if (!b.locked) b.x = mx; }); renderWorkspace(); persistState(); };
    $('#ms-al-t', bar).onclick = () => { pushUndo(); const bs = getSel(), my = Math.min(...bs.map((b) => b.y)); bs.forEach((b) => { if (!b.locked) b.y = my; }); renderWorkspace(); persistState(); };
    $('#ms-col', bar).oninput = (e) => { pushUndoDebounced(); getSel().forEach((b) => { b.bgColor = e.target.value; }); renderWorkspace(); persistState(); };
    $('#ms-dup', bar).onclick = () => { pushUndo(); const copies = getSel().map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid(), x: b.x + 30, y: b.y + 30, locked: false })); c.blocks.push(...copies); multiSelectedIds = new Set(copies.map((x) => x.id)); renderWorkspace(); persistState(); };
    $('#ms-del', bar).onclick = () => { pushUndo(); c.blocks = c.blocks.filter((b) => !multiSelectedIds.has(b.id)); c.connections = c.connections.filter((cn) => !multiSelectedIds.has(cn.from.blockId) && !multiSelectedIds.has(cn.to.blockId)); multiSelectedIds.clear(); renderWorkspace(); persistState(); };
  }

  function setupViewportInteractions() {
    const vp = $('#canvas-viewport'), pointers = new Map();
    let panStart = null, pinchStart = null, marquee = null, holdTimer = null;
    const resetScroll = () => {
      if (vp.scrollTop || vp.scrollLeft) { vp.scrollTop = 0; vp.scrollLeft = 0; }
      const ws = $('#workspace-view'); if (ws.scrollTop || ws.scrollLeft) { ws.scrollTop = 0; ws.scrollLeft = 0; }
      if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
    };
    vp.addEventListener('scroll', resetScroll); $('#workspace-view').addEventListener('scroll', resetScroll);

    vp.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.g-block, .conn-hit, .conn-label-g')) return;
      stopCameraAnim(); closeAllPopovers(); $('#richtext-bar').classList.add('hidden');
      selectedBlockId = null; selectedShapeCtx = null;
      if (!e.shiftKey) multiSelectedIds.clear();
      $$('.g-block.selected, .g-block.multi-selected').forEach((b) => b.classList.remove('selected', 'multi-selected'));
      $$('.g-inner-shape.selected').forEach((s) => s.classList.remove('selected'));
      updateMultiSelectBar();

      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { vp.setPointerCapture(e.pointerId); } catch {}
      const c = getActiveCanvas(); if (!c) return;
      if (pointers.size === 1) {
        if (e.shiftKey) {
          const box = document.createElement('div'); box.className = 'selection-marquee'; document.body.appendChild(box); marquee = { sx: e.clientX, sy: e.clientY, box };
        } else {
          panStart = { px: e.clientX, py: e.clientY, vx: c.viewport.x, vy: c.viewport.y };
          clearTimeout(holdTimer);
          holdTimer = setTimeout(() => {
            if (!panStart) return;
            const box = document.createElement('div'); box.className = 'selection-marquee'; document.body.appendChild(box); marquee = { sx: panStart.px, sy: panStart.py, box }; panStart = null;
          }, 900);
        }
      } else if (pointers.size === 2) {
        clearTimeout(holdTimer); if (marquee) { marquee.box.remove(); marquee = null; }
        const pts = Array.from(pointers.values()), dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const midX = (pts[0].x + pts[1].x) / 2, midY = (pts[0].y + pts[1].y) / 2, rect = vp.getBoundingClientRect();
        pinchStart = { startDist: Math.max(10, dist), startZoom: c.viewport.zoom, worldMidX: (midX - rect.left - c.viewport.x) / c.viewport.zoom, worldMidY: (midY - rect.top - c.viewport.y) / c.viewport.zoom };
        panStart = null;
      }
    });

    vp.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const c = getActiveCanvas(); if (!c) return;
      if (marquee) {
        marquee.box.style.cssText = `left:${Math.min(marquee.sx, e.clientX)}px;top:${Math.min(marquee.sy, e.clientY)}px;width:${Math.abs(e.clientX - marquee.sx)}px;height:${Math.abs(e.clientY - marquee.sy)}px;`;
        return;
      }
      if (pointers.size === 1 && panStart) {
        if (Math.hypot(e.clientX - panStart.px, e.clientY - panStart.py) > 6) clearTimeout(holdTimer);
        c.viewport.x = panStart.vx + (e.clientX - panStart.px); c.viewport.y = panStart.vy + (e.clientY - panStart.py); applyViewportTransform();
      } else if (pointers.size === 2 && pinchStart) {
        const pts = Array.from(pointers.values()), dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const midX = (pts[0].x + pts[1].x) / 2, midY = (pts[0].y + pts[1].y) / 2, rect = vp.getBoundingClientRect();
        const newZ = clamp(pinchStart.startZoom * (dist / pinchStart.startDist), 0.2, 3);
        c.viewport.zoom = newZ; c.viewport.x = (midX - rect.left) - pinchStart.worldMidX * newZ; c.viewport.y = (midY - rect.top) - pinchStart.worldMidY * newZ;
        applyViewportTransform();
      }
    });

    const endPtr = (e) => {
      clearTimeout(holdTimer); if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId); try { vp.releasePointerCapture(e.pointerId); } catch {}
      const c = getActiveCanvas();
      if (marquee) {
        const mr = marquee.box.getBoundingClientRect(); marquee.box.remove(); marquee = null;
        if (mr.width > 8 && mr.height > 8 && c) {
          c.blocks.forEach((b) => {
            const dom = $(`.g-block[data-id="${b.id}"]`); if (!dom) return;
            const br = dom.getBoundingClientRect();
            if (br.right >= mr.left && br.left <= mr.right && br.bottom >= mr.top && br.top <= mr.bottom) { multiSelectedIds.add(b.id); dom.classList.add('multi-selected'); }
          });
          updateMultiSelectBar();
        }
      }
      if (pointers.size === 1 && c) { const rem = Array.from(pointers.values())[0]; panStart = { px: rem.x, py: rem.y, vx: c.viewport.x, vy: c.viewport.y }; pinchStart = null; }
      else if (pointers.size === 0) { panStart = null; pinchStart = null; persistState(); }
    };
    vp.addEventListener('pointerup', endPtr); vp.addEventListener('pointercancel', endPtr);
    vp.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.1 : 0.9, e.clientX, e.clientY, false); }, { passive: false });
  }

  // === БЛОКИ ===
  function renderWorkspace() {
    const c = getActiveCanvas(); if (!c) return;
    applyViewportTransform();
    const layer = $('#blocks-layer'); layer.innerHTML = '';
    [...c.blocks].sort((a, b) => (a.zIndex ?? (a.isSection ? 1 : 10)) - (b.zIndex ?? (b.isSection ? 1 : 10))).forEach((b) => layer.appendChild(createBlockElement(b)));
    newlySpawnedBlockIds.clear(); updateMultiSelectBar(); renderConnections();
  }

  function markBlockEdited(b, el) {
    b.edited = true; b.updatedAt = nowStr();
    if (el) { const ts = $('.g-block-timestamp', el); if (ts) ts.textContent = b.updatedAt; }
  }

  function createBlockElement(b) {
    const c = getActiveCanvas(), el = document.createElement('div');
    const isFixedH = b.height !== 'auto' && !b.collapsed;
    el.className = 'g-block' + (b.isSection ? ' is-section' : '') + (isFixedH ? ' fixed-h' : '') + (b.id === selectedBlockId ? ' selected' : '') + (multiSelectedIds.has(b.id) ? ' multi-selected' : '') + (b.locked ? ' locked' : '') + (b.collapsed ? ' collapsed' : '') + (newlySpawnedBlockIds.has(b.id) ? ' block-appear' : '');
    el.dataset.id = b.id; el.style.left = b.x + 'px'; el.style.top = b.y + 'px';
    el.style.zIndex = b.zIndex ?? (b.isSection ? 1 : 10);
    el.style.width = b.width === 'auto' ? 'auto' : b.width + 'px';
    el.style.height = b.collapsed ? 'auto' : (b.height === 'auto' ? 'auto' : b.height + 'px');
    el.style.maxWidth = b.width === 'auto' ? '560px' : 'none';
    if (b.bgColor) el.style.background = b.bgColor;
    if (b.textColor) el.style.color = b.textColor;
    el.style.setProperty('--b-width', (b.borderWidth ?? 2) + 'px');
    if (b.borderColor) el.style.setProperty('--b-color', b.borderColor);

    const hc = b.textColor || '';
    el.innerHTML = `
      <div class="g-block-header" style="${hc ? 'color:' + hc : ''}">
        <div class="g-drag-handle" title="Move">${ICON_SVG.drag}</div>
        <button class="g-lock-btn ${b.locked ? 'is-locked' : ''}" data-act="lock" title="${b.locked ? t('unlockBlock') : t('lockBlock')}">${b.locked ? ICON_SVG.lock : ICON_SVG.unlock}</button>
        <button class="g-header-btn" data-act="collapse" title="${t('collapseBlock')}">${b.collapsed ? ICON_SVG.chevRight : ICON_SVG.chevDown}</button>
        <div class="g-block-title" contenteditable="true"></div>
        <div class="g-header-actions"><button class="g-header-btn" data-act="settings" title="${t('blockSettings')}">${ICON_SVG.dots}</button></div>
      </div>
      <div class="g-block-body"><div class="g-rich-content" contenteditable="true"></div></div>
      <div class="g-block-timestamp" style="${hc ? 'color:' + hc : ''}">${escHtml(b.updatedAt || '')}</div>
      ${['n','s','w','e','nw','ne','sw','se'].map((d) => `<div class="resize-handle rh-${d}" data-dir="${d}"><span class="rh-dot"></span></div>`).join('')}
      ${['top','right','bottom','left'].map((s) => `<div class="conn-anchor ${s}" data-side="${s}">+</div>`).join('')}
    `;

    const titleEl = $('.g-block-title', el); titleEl.textContent = b.title || '';
    const richEl = $('.g-rich-content', el); richEl.innerHTML = b.html || '';
    const bodyEl = $('.g-block-body', el);

    (b.images || []).forEach((imgObj) => bodyEl.appendChild(createImageElement(b, imgObj, el)));
    (b.tables || []).forEach((tbl) => bodyEl.appendChild(createTableElement(b, tbl, el)));
    (b.audios || []).forEach((aud) => bodyEl.appendChild(F().createAudioElement(b, aud, el, (blk, dom) => { pushUndo(); markBlockEdited(blk, dom); renderWorkspace(); persistState(); })));
    (b.sketches || []).forEach((sk) => bodyEl.appendChild(F().createSketchElement(b, sk, el, t, (blk, dom) => { pushUndoDebounced(); markBlockEdited(blk, dom); persistState(); }, (blk, dom) => { pushUndo(); markBlockEdited(blk, dom); renderWorkspace(); persistState(); })));
    if ((b.shapes && b.shapes.length) || activeShapeDrawTool) bodyEl.appendChild(createShapesCanvasElement(b, el));

    const backlinks = c ? F().getBacklinksForBlock(c, b.id) : [];
    if (backlinks.length) {
      const blBox = document.createElement('div'); blBox.className = 'g-backlinks-box';
      blBox.innerHTML = `<span>${t('backlinksLabel')}</span>` + backlinks.map((bl) => `<button class="g-backlink-chip" data-bl="${bl.id}">↩ ${escHtml(bl.title)}</button>`).join('');
      $$('.g-backlink-chip', blBox).forEach((ch) => { ch.onclick = (e) => { e.stopPropagation(); focusCameraOnBlock(ch.dataset.bl); }; });
      bodyEl.appendChild(blBox);
    }

    el.addEventListener('pointerdown', (e) => {
      closeAllPopovers();
      if (e.shiftKey) {
        if (multiSelectedIds.has(b.id)) multiSelectedIds.delete(b.id); else multiSelectedIds.add(b.id);
        el.classList.toggle('multi-selected', multiSelectedIds.has(b.id)); updateMultiSelectBar(); return;
      }
      if (multiSelectedIds.size && !multiSelectedIds.has(b.id)) {
        multiSelectedIds.clear();
        $$('.g-block.multi-selected').forEach((x) => x.classList.remove('multi-selected'));
        updateMultiSelectBar();
      }
      if (selectedBlockId !== b.id) {
        selectedBlockId = b.id;
        $$('.g-block.selected').forEach((x) => x.classList.remove('selected')); el.classList.add('selected');
      }
    });

    $('[data-act="lock"]', el).onclick = (e) => {
      e.stopPropagation(); pushUndo(); b.locked = !b.locked;
      el.classList.toggle('locked', b.locked); e.currentTarget.classList.toggle('is-locked', b.locked);
      e.currentTarget.innerHTML = b.locked ? ICON_SVG.lock : ICON_SVG.unlock; persistState();
    };
    $('[data-act="collapse"]', el).onclick = (e) => {
      e.stopPropagation(); if (!b.collapsed) b._lastExpandedH = el.offsetHeight;
      b.collapsed = !b.collapsed; renderWorkspace(); persistState();
    };

    titleEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); richEl.focus({ preventScroll: true }); } });
    titleEl.addEventListener('input', () => { pushUndoDebounced(); b.title = titleEl.textContent; markBlockEdited(b, el); persistState(); });
    richEl.addEventListener('focus', () => $('#richtext-bar').classList.remove('hidden'));
    richEl.addEventListener('input', () => { pushUndoDebounced(); F().handleMarkdownShortcut(richEl); b.html = richEl.innerHTML; markBlockEdited(b, el); persistState(); });
    richEl.addEventListener('click', (e) => {
      const link = e.target.closest('a.block-link');
      if (link && link.dataset.targetBlock) { e.preventDefault(); focusCameraOnBlock(link.dataset.targetBlock); return; }
      const li = e.target.closest('li');
      if (li && (li.textContent.startsWith('☐ ') || li.textContent.startsWith('☑ ')) && e.clientX - li.getBoundingClientRect().left < 26) {
        pushUndo(); li.textContent = li.textContent.startsWith('☐ ') ? li.textContent.replace('☐ ', '☑ ') : li.textContent.replace('☑ ', '☐ ');
        b.html = richEl.innerHTML; markBlockEdited(b, el); persistState();
      }
    });

    $('[data-act="settings"]', el).onclick = (e) => { e.stopPropagation(); openBlockSettingsPopover(b, e.currentTarget); };
    setupBlockDrag(b, el); setupBlockResize(b, el);
    $$('.conn-anchor', el).forEach((anc) => { anc.onclick = (e) => { e.stopPropagation(); handleAnchorClick(b.id, anc.dataset.side, anc); }; });
    return el;
  }

  function setupBlockDrag(b, el) {
    const handle = $('.g-drag-handle', el);
    handle.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (b.locked) return;
      pushUndo(); try { handle.setPointerCapture(e.pointerId); } catch {}
      const c = getActiveCanvas(), guidesLayer = $('#smart-guides-layer'), start = { px: e.clientX, py: e.clientY, bx: b.x, by: b.y };
      const group = new Map();
      if (multiSelectedIds.has(b.id) && multiSelectedIds.size > 1) {
        c.blocks.forEach((o) => { if (o.id !== b.id && multiSelectedIds.has(o.id) && !o.locked) group.set(o.id, { blk: o, dom: $(`.g-block[data-id="${o.id}"]`), sx: o.x, sy: o.y }); });
      } else if (b.isSection) {
        const sw = el.offsetWidth, sh = b.collapsed ? (b._lastExpandedH || (b.height !== 'auto' ? b.height : 320)) : el.offsetHeight;
        c.blocks.forEach((o) => {
          if (o.id === b.id || o.locked || o.isSection) return;
          const dom = $(`.g-block[data-id="${o.id}"]`); if (!dom) return;
          const cx = o.x + dom.offsetWidth / 2, cy = o.y + dom.offsetHeight / 2;
          if (cx >= b.x && cx <= b.x + sw && cy >= b.y && cy <= b.y + sh) group.set(o.id, { blk: o, dom, sx: o.x, sy: o.y });
        });
      }
      const excludeIds = new Set([b.id, ...group.keys()]);
      const onMove = (ev) => {
        b.x = start.bx + (ev.clientX - start.px) / c.viewport.zoom;
        b.y = start.by + (ev.clientY - start.py) / c.viewport.zoom;
        F().computeSmartGuides(b, el, c.blocks, guidesLayer, excludeIds);
        el.style.left = b.x + 'px'; el.style.top = b.y + 'px';
        const dx = b.x - start.bx, dy = b.y - start.by;
        group.forEach((g) => { g.blk.x = g.sx + dx; g.blk.y = g.sy + dy; if (g.dom) { g.dom.style.left = g.blk.x + 'px'; g.dom.style.top = g.blk.y + 'px'; } });
        renderConnections();
      };
      const onUp = () => {
        F().clearSmartGuides(guidesLayer);
        handle.removeEventListener('pointermove', onMove); handle.removeEventListener('pointerup', onUp); handle.removeEventListener('pointercancel', onUp);
        persistState();
      };
      handle.addEventListener('pointermove', onMove); handle.addEventListener('pointerup', onUp); handle.addEventListener('pointercancel', onUp);
    });
  }

  function setupBlockResize(b, el) {
    $$('.resize-handle', el).forEach((rh) => {
      rh.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); if (b.locked) return;
        pushUndo(); try { rh.setPointerCapture(e.pointerId); } catch {}
        const dir = rh.dataset.dir, c = getActiveCanvas(), rect = el.getBoundingClientRect();
        const startW = rect.width / c.viewport.zoom, startH = rect.height / c.viewport.zoom;
        const start = { px: e.clientX, py: e.clientY, x: b.x, y: b.y, w: startW, h: startH };
        el.classList.add('resizing'); el.style.maxWidth = 'none';
        const guide = document.createElement('div'); guide.className = 'resize-guide-box'; $('#blocks-layer').appendChild(guide);
        const badge = document.createElement('div'); badge.className = 'resize-dim-badge'; document.body.appendChild(badge);
        const syncGuide = (x, y, w, h, cx, cy) => {
          guide.style.cssText = `left:${x - 4}px;top:${y - 4}px;width:${w + 8}px;height:${h + 8}px;`;
          badge.textContent = `${Math.round(w)} × ${Math.round(h)} px`;
          badge.style.left = Math.min(window.innerWidth - 120, cx + 14) + 'px'; badge.style.top = Math.max(58, cy - 34) + 'px';
        };
        syncGuide(b.x, b.y, startW, startH, e.clientX, e.clientY);
        const onMove = (ev) => {
          const dx = (ev.clientX - start.px) / c.viewport.zoom, dy = (ev.clientY - start.py) / c.viewport.zoom;
          if (dir.includes('e')) { b.width = Math.max(160, Math.round(start.w + dx)); el.style.width = b.width + 'px'; }
          if (dir.includes('w')) { const nw = Math.max(160, Math.round(start.w - dx)); b.x = start.x + (start.w - nw); b.width = nw; el.style.left = b.x + 'px'; el.style.width = b.width + 'px'; }
          if (dir.includes('s')) { b.height = Math.max(90, Math.round(start.h + dy)); el.style.height = b.height + 'px'; el.classList.add('fixed-h'); }
          if (dir.includes('n')) { const nh = Math.max(90, Math.round(start.h - dy)); b.y = start.y + (start.h - nh); b.height = nh; el.style.top = b.y + 'px'; el.style.height = b.height + 'px'; el.classList.add('fixed-h'); }
          syncGuide(b.x, b.y, el.offsetWidth, el.offsetHeight, ev.clientX, ev.clientY); renderConnections();
        };
        const cleanup = () => {
          el.classList.remove('resizing'); guide.remove(); badge.remove();
          rh.removeEventListener('pointermove', onMove); rh.removeEventListener('pointerup', cleanup); rh.removeEventListener('pointercancel', cleanup);
          persistState();
        };
        rh.addEventListener('pointermove', onMove); rh.addEventListener('pointerup', cleanup); rh.addEventListener('pointercancel', cleanup);
      });
    });
  }

  // === ВБУДОВАНІ КАРТИНКИ, ТАБЛИЦІ, ФІГУРИ ===
  function createImageElement(b, imgObj, blockEl) {
    const wrap = document.createElement('div');
    wrap.className = 'g-img-wrap' + (!imgObj.height ? ' auto-img-h' : '');
    wrap.style.cssText = `width:${imgObj.width || 240}px;height:${imgObj.height ? imgObj.height + 'px' : 'auto'};border-radius:${imgObj.radius || 0}px;overflow:hidden;border:${imgObj.borderWidth || 0}px solid ${imgObj.borderColor || '#4f46e5'};`;
    wrap.innerHTML = `<img src="${imgObj.src}" style="object-fit:${imgObj.fit || 'contain'}" alt="">`;
    wrap.onclick = (e) => { e.stopPropagation(); openImageSettingsPopover(b, imgObj, wrap, blockEl); };
    return wrap;
  }

  function openImageSettingsPopover(b, imgObj, wrap, blockEl) {
    closeAllPopovers(); const pop = $('#image-settings-popover'), r = wrap.getBoundingClientRect();
    pop.innerHTML = `<b>${t('imageSettings')}</b><div class="pop-row"><span>${t('widthLabel')}</span><input type="range" id="im-w" min="60" max="600" value="${imgObj.width||240}"></div><div class="pop-row"><span>${t('heightLabel')} (0=${t('free')})</span><input type="range" id="im-h" min="0" max="500" value="${imgObj.height||0}"></div><div class="pop-row"><span>${t('radius')}</span><input type="range" id="im-r" min="0" max="60" value="${imgObj.radius||0}"></div><div class="pop-row"><span>${t('border')}</span><input type="range" id="im-b" min="0" max="14" value="${imgObj.borderWidth||0}"></div><div class="pop-row"><span>${t('borderColor')}</span><input type="color" id="im-bc" value="${imgObj.borderColor||'#4f46e5'}"></div><div class="pop-row"><span>${t('fit')}</span><select id="im-fit" class="rt-select"><option value="contain" ${imgObj.fit==='contain'?'selected':''}>${t('fitContain')}</option><option value="cover" ${imgObj.fit==='cover'?'selected':''}>${t('fitCover')}</option><option value="fill" ${imgObj.fit==='fill'?'selected':''}>${t('fitFill')}</option></select></div><button id="im-del" class="ui-btn small danger">${t('deleteImage')}</button>`;
    positionPopover(pop, r.right + 8, r.top);
    const sync = () => {
      pushUndoDebounced();
      imgObj.width = +$('#im-w', pop).value; imgObj.height = +$('#im-h', pop).value; imgObj.radius = +$('#im-r', pop).value;
      imgObj.borderWidth = +$('#im-b', pop).value; imgObj.borderColor = $('#im-bc', pop).value; imgObj.fit = $('#im-fit', pop).value;
      wrap.classList.toggle('auto-img-h', !imgObj.height);
      wrap.style.width = imgObj.width + 'px'; wrap.style.height = imgObj.height ? imgObj.height + 'px' : 'auto';
      wrap.style.borderRadius = imgObj.radius + 'px'; wrap.style.border = `${imgObj.borderWidth}px solid ${imgObj.borderColor}`;
      $('img', wrap).style.objectFit = imgObj.fit; markBlockEdited(b, blockEl); persistState();
    };
    $$('input, select', pop).forEach((el) => el.addEventListener('input', sync));
    $('#im-del', pop).onclick = () => { pushUndo(); b.images = b.images.filter((x) => x.id !== imgObj.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  function createTableElement(b, tbl, blockEl) {
    const wrap = document.createElement('div'); wrap.className = 'g-table-wrap';
    const table = document.createElement('table'); table.className = 'g-table'; table.style.setProperty('--grid-color', tbl.gridColor || '#9ca3af');
    tbl.rows.forEach((row, ri) => {
      const tr = document.createElement('tr');
      row.forEach((cellVal, ci) => {
        const cell = document.createElement(ri === 0 ? 'th' : 'td'); cell.contentEditable = !tbl.hasHtmlCells;
        if (tbl.hasHtmlCells) cell.innerHTML = cellVal; else cell.textContent = cellVal;
        cell.oninput = () => { pushUndoDebounced(); tbl.rows[ri][ci] = cell.textContent; markBlockEdited(b, blockEl); persistState(); };
        if (!tbl.readOnlyHeader && !tbl.hasHtmlCells) cell.oncontextmenu = (e) => { e.preventDefault(); openTableSettingsPopover(b, tbl, table, cell); };
        tr.appendChild(cell);
      });
      table.appendChild(tr);
    });
    wrap.appendChild(table);
    if (!tbl.readOnlyHeader && !tbl.hasHtmlCells) {
      const bar = document.createElement('div'); bar.style.marginTop = '6px';
      bar.innerHTML = `<button class="ui-btn small" style="height:24px;font-size:11px">⚙ ${t('tableSettings')}</button>`;
      bar.firstChild.onclick = (e) => openTableSettingsPopover(b, tbl, table, e.currentTarget);
      wrap.appendChild(bar);
    }
    return wrap;
  }

  function openTableSettingsPopover(b, tbl, tableEl, anchorEl) {
    closeAllPopovers(); const pop = $('#table-settings-popover'), r = anchorEl.getBoundingClientRect();
    pop.innerHTML = `<b>${t('tableSettings')}</b><div class="pop-row"><span>${t('gridColor')}</span><input type="color" id="tbl-col" value="${tbl.gridColor||'#9ca3af'}"></div><div class="pop-row"><button id="tbl-ar" class="ui-btn small">${t('addRow')}</button><button id="tbl-dr" class="ui-btn small">${t('delRow')}</button></div><div class="pop-row"><button id="tbl-ac" class="ui-btn small">${t('addCol')}</button><button id="tbl-dc" class="ui-btn small">${t('delCol')}</button></div><button id="tbl-del" class="ui-btn small danger">${t('deleteTable')}</button>`;
    positionPopover(pop, r.left, r.bottom + 6);
    $('#tbl-col', pop).oninput = (e) => { pushUndoDebounced(); tbl.gridColor = e.target.value; tableEl.style.setProperty('--grid-color', tbl.gridColor); persistState(); };
    $('#tbl-ar', pop).onclick = () => { pushUndo(); tbl.rows.push(new Array(tbl.rows[0].length).fill('')); renderWorkspace(); persistState(); };
    $('#tbl-dr', pop).onclick = () => { if (tbl.rows.length > 1) { pushUndo(); tbl.rows.pop(); renderWorkspace(); persistState(); } };
    $('#tbl-ac', pop).onclick = () => { pushUndo(); tbl.rows.forEach((row) => row.push('')); renderWorkspace(); persistState(); };
    $('#tbl-dc', pop).onclick = () => { if (tbl.rows[0].length > 1) { pushUndo(); tbl.rows.forEach((row) => row.pop()); renderWorkspace(); persistState(); } };
    $('#tbl-del', pop).onclick = () => { pushUndo(); b.tables = b.tables.filter((x) => x.id !== tbl.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  function renderShapeInnerSVG(sh) {
    const stroke = sh.borderColor || '#4f46e5', fill = (sh.fillHex || '#4f46e5') + '33', sw = sh.borderWidth ?? 2;
    if (sh.type === 'rect') return `<svg width="100%" height="100%"><rect x="${sw/2}" y="${sw/2}" width="${Math.max(1, sh.w-sw)}" height="${Math.max(1, sh.h-sw)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="6"/></svg>`;
    if (sh.type === 'ellipse') return `<svg width="100%" height="100%"><ellipse cx="${sh.w/2}" cy="${sh.h/2}" rx="${Math.max(1, sh.w/2-sw)}" ry="${Math.max(1, sh.h/2-sw)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/></svg>`;
    const marker = sh.type === 'arrow' ? `marker-end="url(#sh-arr-${sh.id})"` : '';
    return `<svg width="100%" height="100%" overflow="visible"><defs><marker id="sh-arr-${sh.id}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="${stroke}"/></marker></defs><line x1="2" y1="${sh.h/2}" x2="${Math.max(4, sh.w-4)}" y2="${sh.h/2}" stroke="${stroke}" stroke-width="${sw}" ${marker}/></svg>`;
  }

  function createShapesCanvasElement(b, blockEl) {
    const area = document.createElement('div'); area.className = 'g-shapes-canvas' + (activeShapeDrawTool ? ' drawing-active' : '');
    area.style.minHeight = Math.max(130, ...(b.shapes || []).map((s) => s.y + s.h + 18)) + 'px';
    const makeNode = (sh) => {
      const node = document.createElement('div'); node.className = 'g-inner-shape' + (selectedShapeCtx?.shapeId === sh.id ? ' selected' : '');
      node.style.cssText = `left:${sh.x}px;top:${sh.y}px;width:${sh.w}px;height:${sh.h}px;`;
      node.innerHTML = renderShapeInnerSVG(sh) + `<button class="shape-gear-btn">${ICON_SVG.gear}</button>`;
      $('.shape-gear-btn', node).onclick = (e) => { e.stopPropagation(); openShapeSettingsPopover(b, sh, node); };
      ['nw','n','ne','e','se','s','sw','w'].forEach((dir) => {
        const h = document.createElement('div'); h.className = 'shape-handle';
        const pos = { nw:'top:-6px;left:-6px', n:'top:-6px;left:calc(50% - 6px)', ne:'top:-6px;right:-6px', e:'top:calc(50% - 6px);right:-6px', se:'bottom:-6px;right:-6px', s:'bottom:-6px;left:calc(50% - 6px)', sw:'bottom:-6px;left:-6px', w:'top:calc(50% - 6px);left:-6px' };
        h.style.cssText = pos[dir];
        h.onpointerdown = (e) => {
          e.stopPropagation(); pushUndo(); h.setPointerCapture(e.pointerId);
          const st = { px: e.clientX, py: e.clientY, x: sh.x, y: sh.y, w: sh.w, h: sh.h };
          const mv = (ev) => {
            const dx = ev.clientX - st.px, dy = ev.clientY - st.py;
            if (dir.includes('e')) sh.w = Math.max(20, st.w + dx); if (dir.includes('s')) sh.h = Math.max(16, st.h + dy);
            if (dir.includes('w')) { sh.w = Math.max(20, st.w - dx); sh.x = st.x + (st.w - sh.w); }
            if (dir.includes('n')) { sh.h = Math.max(16, st.h - dy); sh.y = st.y + (st.h - sh.h); }
            node.style.left = sh.x + 'px'; node.style.top = sh.y + 'px'; node.style.width = sh.w + 'px'; node.style.height = sh.h + 'px';
            node.querySelector('svg').outerHTML = renderShapeInnerSVG(sh);
          };
          const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); markBlockEdited(b, blockEl); renderWorkspace(); persistState(); };
          h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up);
        };
        node.appendChild(h);
      });
      node.onpointerdown = (e) => {
        if (e.target.closest('.shape-handle, .shape-gear-btn')) return;
        e.stopPropagation(); pushUndo(); selectedShapeCtx = { blockId: b.id, shapeId: sh.id };
        $$('.g-inner-shape.selected').forEach((x) => x.classList.remove('selected')); node.classList.add('selected');
        const st = { px: e.clientX, py: e.clientY, x: sh.x, y: sh.y }; node.setPointerCapture(e.pointerId);
        const mv = (ev) => { sh.x = Math.max(0, st.x + ev.clientX - st.px); sh.y = Math.max(0, st.y + ev.clientY - st.py); node.style.left = sh.x + 'px'; node.style.top = sh.y + 'px'; };
        const up = () => { node.removeEventListener('pointermove', mv); node.removeEventListener('pointerup', up); persistState(); };
        node.addEventListener('pointermove', mv); node.addEventListener('pointerup', up);
      };
      return node;
    };
    (b.shapes || []).forEach((sh) => area.appendChild(makeNode(sh)));
    area.addEventListener('pointerdown', (e) => {
      if (!activeShapeDrawTool) return;
      e.stopPropagation(); const rect = area.getBoundingClientRect(), sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const newSh = { id: uid(), type: activeShapeDrawTool, x: sx, y: sy, w: 40, h: 30, borderColor: '#4f46e5', fillHex: '#4f46e5', borderWidth: 2 };
      b.shapes = b.shapes || []; pushUndo(); b.shapes.push(newSh);
      const preview = makeNode(newSh); preview.classList.add('selected'); area.appendChild(preview); area.setPointerCapture(e.pointerId);
      const mv = (ev) => {
        const cx = ev.clientX - rect.left, cy = ev.clientY - rect.top;
        newSh.x = Math.max(0, Math.min(sx, cx)); newSh.y = Math.max(0, Math.min(sy, cy));
        newSh.w = Math.max(24, Math.abs(cx - sx)); newSh.h = Math.max(20, Math.abs(cy - sy));
        preview.style.left = newSh.x + 'px'; preview.style.top = newSh.y + 'px'; preview.style.width = newSh.w + 'px'; preview.style.height = newSh.h + 'px';
        preview.querySelector('svg').outerHTML = renderShapeInnerSVG(newSh);
      };
      const up = () => {
        area.removeEventListener('pointermove', mv); area.removeEventListener('pointerup', up);
        activeShapeDrawTool = null; $('#tb-shapes').classList.remove('active');
        selectedShapeCtx = { blockId: b.id, shapeId: newSh.id }; markBlockEdited(b, blockEl); renderWorkspace(); persistState();
      };
      area.addEventListener('pointermove', mv); area.addEventListener('pointerup', up);
    });
    return area;
  }

  function openShapeSettingsPopover(b, sh, node) {
    closeAllPopovers(); const pop = $('#shape-settings-popover'), r = node.getBoundingClientRect();
    pop.innerHTML = `<b>${t('shapeSettings')}</b><div class="pop-row"><span>${t('borderColor')}</span><input type="color" id="sh-bc" value="${sh.borderColor||'#4f46e5'}"></div><div class="pop-row"><span>${t('fillColor')}</span><input type="color" id="sh-fc" value="${sh.fillHex||'#4f46e5'}"></div><div class="pop-row"><span>${t('thickness')}</span><input type="range" id="sh-bw" min="1" max="12" value="${sh.borderWidth??2}"></div><button id="sh-del" class="ui-btn small danger">${t('deleteShape')}</button>`;
    positionPopover(pop, r.right + 8, r.top);
    $('#sh-bc', pop).oninput = (e) => { pushUndoDebounced(); sh.borderColor = e.target.value; renderWorkspace(); persistState(); };
    $('#sh-fc', pop).oninput = (e) => { pushUndoDebounced(); sh.fillHex = e.target.value; renderWorkspace(); persistState(); };
    $('#sh-bw', pop).oninput = (e) => { pushUndoDebounced(); sh.borderWidth = +e.target.value; renderWorkspace(); persistState(); };
    $('#sh-del', pop).onclick = () => { pushUndo(); b.shapes = b.shapes.filter((x) => x.id !== sh.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  // === НАЛАШТУВАННЯ БЛОКА ===
  function openBlockSettingsPopover(b, anchorBtn) {
    closeAllPopovers(); const pop = $('#block-settings-popover'), r = anchorBtn.getBoundingClientRect();
    const makeSw = (prop) => RAINBOW_PALETTE.map((col) => `<button class="swatch ${b[prop]===col?'active':''}" data-prop="${prop}" data-col="${col}" style="background:${col}"></button>`).join('');
    pop.innerHTML = `<b>${t('blockSettings')}</b><div class="pop-row"><span>${t('widthPx')}</span><div style="display:flex;gap:4px"><input type="number" id="bs-wn" class="size-num-input" min="160" max="2400" placeholder="${t('autoPlaceholder')}" value="${b.width==='auto'?'':Math.round(b.width)}"><button id="bs-tw" class="ui-btn small">${b.width==='auto'?t('fixBtn'):t('freeBtn')}</button></div></div><div class="pop-row"><span>${t('heightPx')}</span><div style="display:flex;gap:4px"><input type="number" id="bs-hn" class="size-num-input" min="90" max="2400" placeholder="${t('autoPlaceholder')}" value="${b.height==='auto'?'':Math.round(b.height)}"><button id="bs-th" class="ui-btn small">${b.height==='auto'?t('fixBtn'):t('freeBtn')}</button></div></div><div class="pop-row"><button id="bs-front" class="ui-btn small">${t('bringFront')}</button><button id="bs-back" class="ui-btn small">${t('sendBack')}</button></div><div class="pop-row"><span>${t('borderWidth')} (${b.borderWidth??2}px)</span><input type="range" id="bs-bw" min="0" max="20" value="${b.borderWidth??2}"></div><div><small>${t('borderColor')}:</small><div class="palette-grid">${makeSw('borderColor')}</div></div><div><small>${t('blockBg')}:</small><div class="palette-grid">${makeSw('bgColor')}</div></div><div><small>${t('textColor')}:</small><div class="palette-grid">${makeSw('textColor')}</div></div><button id="bs-tpl" class="ui-btn small">${t('saveAsTpl')}</button><button id="bs-del" class="ui-btn small danger">${t('delete')}</button>`;
    positionPopover(pop, r.right + 8, r.top);
    const blockEl = $(`.g-block[data-id="${b.id}"]`), c = getActiveCanvas();
    const refreshPop = () => openBlockSettingsPopover(b, $(`.g-block[data-id="${b.id}"] [data-act="settings"]`));
    $('#bs-wn', pop).onchange = (e) => { pushUndo(); const v = parseInt(e.target.value, 10); b.width = (!isNaN(v) && v >= 160) ? v : 'auto'; renderWorkspace(); refreshPop(); persistState(); };
    $('#bs-hn', pop).onchange = (e) => { pushUndo(); const v = parseInt(e.target.value, 10); b.height = (!isNaN(v) && v >= 90) ? v : 'auto'; renderWorkspace(); refreshPop(); persistState(); };
    $('#bs-tw', pop).onclick = () => { pushUndo(); b.width = b.width === 'auto' ? Math.round(blockEl.offsetWidth) : 'auto'; renderWorkspace(); refreshPop(); persistState(); };
    $('#bs-th', pop).onclick = () => { pushUndo(); b.height = b.height === 'auto' ? Math.round(blockEl.offsetHeight) : 'auto'; renderWorkspace(); refreshPop(); persistState(); };
    $('#bs-front', pop).onclick = () => { pushUndo(); b.zIndex = Math.max(10, ...c.blocks.map((x) => x.zIndex ?? 10)) + 1; renderWorkspace(); persistState(); };
    $('#bs-back', pop).onclick = () => {
      pushUndo(); const minZ = Math.min(...c.blocks.map((x) => x.zIndex ?? 10));
      if (minZ <= 1) c.blocks.forEach((x) => { x.zIndex = (x.zIndex ?? 10) + 1; });
      b.zIndex = Math.max(1, minZ - 1); renderWorkspace(); persistState();
    };
    $('#bs-bw', pop).oninput = (e) => { pushUndoDebounced(); b.borderWidth = +e.target.value; blockEl.style.setProperty('--b-width', b.borderWidth + 'px'); persistState(); };
    $$('.swatch', pop).forEach((sw) => { sw.onclick = () => { pushUndo(); b[sw.dataset.prop] = sw.dataset.col; renderWorkspace(); refreshPop(); persistState(); }; });
    $('#bs-tpl', pop).onclick = () => {
      state.customTemplates = state.customTemplates || [];
      state.customTemplates.push({ id: uid(), title: b.title || 'Template', html: b.html, tables: JSON.parse(JSON.stringify(b.tables || [])), bgColor: b.bgColor, textColor: b.textColor, borderColor: b.borderColor, borderWidth: b.borderWidth });
      persistState(); showToast(t('tplSavedMsg'));
    };
    $('#bs-del', pop).onclick = () => { pushUndo(); c.blocks = c.blocks.filter((x) => x.id !== b.id); c.connections = c.connections.filter((cn) => cn.from.blockId !== b.id && cn.to.blockId !== b.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  // === ЗВ'ЯЗКИ ===
  function handleAnchorClick(blockId, side, anchorEl) {
    if (!connectMode) return;
    if (!connectSource) { connectSource = { blockId, side }; $$('.conn-anchor.active-source').forEach((a) => a.classList.remove('active-source')); anchorEl.classList.add('active-source'); return; }
    if (connectSource.blockId === blockId && connectSource.side === side) { connectSource = null; anchorEl.classList.remove('active-source'); return; }
    pushUndo();
    getActiveCanvas().connections.push({ id: uid(), from: connectSource, to: { blockId, side }, curved: true, style: 'solid', thickness: 2, arrow: true, color: '#4f46e5', label: '', bendOffset: { x: 0, y: 0 } });
    connectSource = null; $$('.conn-anchor.active-source').forEach((a) => a.classList.remove('active-source')); renderWorkspace(); persistState();
  }

  function getAnchorWorldPoint(blockId, side) {
    const b = getActiveCanvas().blocks.find((x) => x.id === blockId), el = $(`.g-block[data-id="${blockId}"]`);
    if (!b || !el) return null;
    const w = el.offsetWidth, h = el.offsetHeight;
    if (side === 'top') return { x: b.x + w / 2, y: b.y };
    if (side === 'bottom') return { x: b.x + w / 2, y: b.y + h };
    if (side === 'left') return { x: b.x, y: b.y + h / 2 };
    return { x: b.x + w, y: b.y + h / 2 };
  }

  function renderConnections() {
    const svg = $('#connections-layer'), c = getActiveCanvas(); if (!c) return;
    const OFFSET = 20000; let defs = '<defs>', body = '';
    c.connections.forEach((cn) => {
      const p1 = getAnchorWorldPoint(cn.from.blockId, cn.from.side), p2 = getAnchorWorldPoint(cn.to.blockId, cn.to.side);
      if (!p1 || !p2) return;
      const x1 = p1.x + OFFSET, y1 = p1.y + OFFSET, x2 = p2.x + OFFSET, y2 = p2.y + OFFSET, col = cn.color || '#4f46e5';
      defs += `<marker id="arr-${cn.id}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="${col}"/></marker>`;
      const cx = (x1 + x2) / 2 + (cn.bendOffset?.x || 0), cy = (y1 + y2) / 2 + (cn.bendOffset?.y || 0);
      const d = cn.curved ? `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}` : `M ${x1} ${y1} L ${x2} ${y2}`;
      const lx = cn.curved ? 0.25 * x1 + 0.5 * cx + 0.25 * x2 : (x1 + x2) / 2, ly = cn.curved ? 0.25 * y1 + 0.5 * cy + 0.25 * y2 : (y1 + y2) / 2;
      const dash = cn.style === 'dashed' ? '8,6' : cn.style === 'dotted' ? '2,5' : '', lw = Math.max(64, (cn.label || '').length * 7 + 18);
      body += `<g data-conn-id="${cn.id}"><path d="${d}" fill="none" stroke="transparent" stroke-width="18" class="conn-hit"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${cn.thickness||2}" ${dash?`stroke-dasharray="${dash}"`:''} ${cn.arrow?`marker-end="url(#arr-${cn.id})"`:''}/>${cn.label?`<g class="conn-label-g" transform="translate(${lx},${ly})"><rect x="${-lw/2}" y="-12" width="${lw}" height="24" rx="8" fill="var(--bg-surface)" stroke="${col}" stroke-width="1.2"/><text x="0" y="4" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-main)">${escHtml(cn.label)}</text></g>`:''}</g>`;
    });
    svg.innerHTML = defs + '</defs>' + body;
    $$('[data-conn-id]', svg).forEach((g) => {
      const cn = c.connections.find((x) => x.id === g.dataset.connId); if (!cn) return;
      g.onpointerdown = (e) => {
        e.stopPropagation(); let dragged = false;
        const st = { px: e.clientX, py: e.clientY, ox: cn.bendOffset?.x || 0, oy: cn.bendOffset?.y || 0 };
        const mv = (ev) => {
          if (Math.hypot(ev.clientX - st.px, ev.clientY - st.py) > 4) { if (!dragged) pushUndo(); dragged = true; }
          if (!cn.curved) return;
          cn.bendOffset = { x: st.ox + ((ev.clientX - st.px) * 2) / c.viewport.zoom, y: st.oy + ((ev.clientY - st.py) * 2) / c.viewport.zoom };
          renderConnections();
        };
        const up = (ev) => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); if (dragged) persistState(); else openConnSettingsPopover(cn, ev.clientX, ev.clientY); };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
      };
    });
  }

  function openConnSettingsPopover(cn, cx, cy) {
    closeAllPopovers(); const pop = $('#conn-settings-popover');
    pop.innerHTML = `<b>${t('connSettings')}</b><div class="pop-row"><span>${t('label')}</span><input id="cn-lbl" class="dialog-input" style="width:145px;height:30px" value="${escHtml(cn.label||'')}"></div><div class="pop-row"><span>${t('curve')}</span><select id="cn-curv" class="rt-select"><option value="1" ${cn.curved?'selected':''}>${t('flexibleCurve')}</option><option value="0" ${!cn.curved?'selected':''}>${t('straightFixed')}</option></select></div><div class="pop-row"><span>${t('style')}</span><select id="cn-sty" class="rt-select"><option value="solid" ${cn.style==='solid'?'selected':''}>${t('solid')}</option><option value="dashed" ${cn.style==='dashed'?'selected':''}>${t('dashed')}</option><option value="dotted" ${cn.style==='dotted'?'selected':''}>${t('dotted')}</option></select></div><div class="pop-row"><span>${t('thickness')}</span><input type="range" id="cn-th" min="1" max="10" value="${cn.thickness||2}"></div><div class="pop-row"><span>${t('arrow')}</span><input type="checkbox" id="cn-arr" ${cn.arrow?'checked':''}></div><div class="pop-row"><span>${t('color')}</span><input type="color" id="cn-col" value="${cn.color||'#4f46e5'}"></div><button id="cn-del" class="ui-btn small danger">${t('deleteConn')}</button>`;
    positionPopover(pop, cx + 10, cy + 10);
    const upd = () => { pushUndoDebounced(); cn.label = $('#cn-lbl', pop).value; cn.curved = $('#cn-curv', pop).value === '1'; cn.style = $('#cn-sty', pop).value; cn.thickness = +$('#cn-th', pop).value; cn.arrow = $('#cn-arr', pop).checked; cn.color = $('#cn-col', pop).value; renderConnections(); persistState(); };
    $$('input, select', pop).forEach((el) => el.addEventListener('input', upd));
    $('#cn-del', pop).onclick = () => { pushUndo(); const c = getActiveCanvas(); c.connections = c.connections.filter((x) => x.id !== cn.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  // === СКРІПКА, КАМЕРА, ЕКСПОРТ (З ANDROID NATIVE SAVE), DRIVE ===
  function openPaperclipPopover() {
    const c = getActiveCanvas();
    if (!c || !savedSelectionRange || savedSelectionRange.collapsed || !document.contains(savedSelectionRange.commonAncestorContainer)) { showToast(t('selectTextFirst')); return; }
    closeAllPopovers(); const pop = $('#paperclip-popover'), r = $('#tb-paperclip').getBoundingClientRect();
    pop.innerHTML = `<b>${t('linkPrompt')}</b>` + c.blocks.map((b) => `<button class="pop-item" data-target="${b.id}">📎 ${escHtml(b.title || t('untitledCanvas'))}</button>`).join('');
    positionPopover(pop, r.left, r.bottom + 8);
    $$('.pop-item', pop).forEach((btn) => {
      btn.onclick = () => {
        pushUndo();
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(savedSelectionRange);
        const a = document.createElement('a'); a.className = 'block-link'; a.dataset.targetBlock = btn.dataset.target; a.textContent = '📎 ' + savedSelectionRange.toString();
        savedSelectionRange.deleteContents(); savedSelectionRange.insertNode(a);
        const rich = a.closest('.g-rich-content'), blockEl = a.closest('.g-block');
        if (rich && blockEl) { const blk = c.blocks.find((x) => x.id === blockEl.dataset.id); if (blk) { blk.html = rich.innerHTML; markBlockEdited(blk, blockEl); persistState(); } }
        closeAllPopovers(); renderWorkspace();
      };
    });
  }

  function focusCameraOnBlock(blockId) {
    const c = getActiveCanvas(), b = c?.blocks.find((x) => x.id === blockId); if (!b) return;
    const dom = $(`.g-block[data-id="${b.id}"]`), vp = $('#canvas-viewport').getBoundingClientRect();
    const w = dom ? dom.offsetWidth : 300, h = dom ? dom.offsetHeight : 140;
    selectedBlockId = b.id; $$('.g-block.selected').forEach((x) => x.classList.remove('selected')); if (dom) dom.classList.add('selected');
    animateCameraTo(vp.width / 2 - (b.x + w / 2) * c.viewport.zoom, vp.height / 2 - (b.y + h / 2) * c.viewport.zoom, c.viewport.zoom);
  }

  function openExportPopover() {
    closeAllPopovers(); const pop = $('#export-popover'), r = $('#tb-export').getBoundingClientRect();
    pop.innerHTML = `<b>${t('exportTitle')}</b><button class="pop-item" id="exp-ap">${t('expAllPng')}</button><button class="pop-item" id="exp-ad">${t('expAllPdf')}</button>${selectedBlockId?`<button class="pop-item" id="exp-bp">${t('expBlkPng')}</button><button class="pop-item" id="exp-bd">${t('expBlkPdf')}</button>`:''}`;
    positionPopover(pop, r.right - 220, r.bottom + 8);
    $('#exp-ap', pop).onclick = () => runExport(false, 'png'); $('#exp-ad', pop).onclick = () => runExport(false, 'pdf');
    if (selectedBlockId) { $('#exp-bp', pop).onclick = () => runExport(true, 'png'); $('#exp-bd', pop).onclick = () => runExport(true, 'pdf'); }
  }

  async function runExport(singleBlock, type) {
    closeAllPopovers();
    const bg = state.theme === 'dark' ? '#121418' : '#f4f5f7';
    if (typeof window.html2canvas !== 'function') { if (type === 'pdf') window.print(); return; }
    let targetEl = null, tempClone = null;
    if (singleBlock && selectedBlockId) {
      targetEl = $(`.g-block[data-id="${selectedBlockId}"]`);
    } else {
      const c = getActiveCanvas(), blocks = $$('.g-block');
      if (blocks.length) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        c.blocks.forEach((b) => {
          const dom = $(`.g-block[data-id="${b.id}"]`), w = dom ? dom.offsetWidth : 300, h = dom ? dom.offsetHeight : 160;
          minX = Math.min(minX, b.x); minY = Math.min(minY, b.y); maxX = Math.max(maxX, b.x + w); maxY = Math.max(maxY, b.y + h);
        });
        const pad = 48, fullW = Math.max(400, maxX - minX + pad * 2), fullH = Math.max(300, maxY - minY + pad * 2);
        tempClone = document.createElement('div');
        tempClone.style.cssText = `position:fixed;left:-99999px;top:0;width:${fullW}px;height:${fullH}px;background:${bg};overflow:hidden;`;
        const wc = $('#canvas-world').cloneNode(true);
        wc.style.transform = `translate(${-minX + pad}px, ${-minY + pad}px) scale(1)`;
        $$('.resize-handle, .conn-anchor, .g-header-actions, .g-lock-btn', wc).forEach((n) => n.remove());
        tempClone.appendChild(wc); document.body.appendChild(tempClone); targetEl = tempClone;
      } else { targetEl = $('#canvas-viewport'); }
    }
    try {
      const canvasImg = await window.html2canvas(targetEl, { backgroundColor: bg, scale: 2, useCORS: true });
      const dataUrl = canvasImg.toDataURL('image/png'), fname = `grimoire-${Date.now()}.${type}`;
      if (type === 'png') {
        F().saveDataUrlOrText(dataUrl, fname, 'image/png', false, (path) => showToast(t('savedToDownloads') + path));
      } else if (window.jspdf?.jsPDF) {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ orientation: canvasImg.width > canvasImg.height ? 'l' : 'p', unit: 'px', format: [canvasImg.width, canvasImg.height] });
        pdf.addImage(dataUrl, 'PNG', 0, 0, canvasImg.width, canvasImg.height);
        F().saveDataUrlOrText(pdf.output('datauristring'), fname, 'application/pdf', false, (path) => showToast(t('savedToDownloads') + path));
      } else window.print();
    } finally { if (tempClone) tempClone.remove(); }
  }

  function openDriveDialog() {
    const isNativeOrFile = !!window.GrimoireNative || location.protocol === 'file:' || (location.protocol === 'https:' && location.hostname === 'localhost');
    showDialog(`<h3 style="margin:0">${t('driveTitle')}</h3><small>${t('driveHint')}</small><input id="gd-cid" class="dialog-input" placeholder="xxxx.apps.googleusercontent.com" value="${escHtml(state.driveClientId||'')}"><div style="display:flex;flex-wrap:wrap;gap:8px"><button id="gd-auth" class="ui-btn primary">${t('driveSyncBtn')}</button>${driveToken?`<button id="gd-out" class="ui-btn danger">${t('driveSignOut')}</button>`:''}<button id="gd-close" class="ui-btn">${t('close')}</button></div><small id="gd-status" style="color:var(--text-muted)">${isNativeOrFile ? t('driveWebOnly') : ''}</small>`, (card, close) => {
      $('#gd-close', card).onclick = close;
      if ($('#gd-out', card)) $('#gd-out', card).onclick = () => { if (driveToken && window.google?.accounts?.oauth2) google.accounts.oauth2.revoke(driveToken); driveToken = null; close(); };
      $('#gd-auth', card).onclick = () => {
        if (isNativeOrFile) { $('#gd-status', card).textContent = t('driveWebOnly'); return; }
        state.driveClientId = $('#gd-cid', card).value.trim(); persistState(true);
        if (!state.driveClientId || !window.google?.accounts?.oauth2) { $('#gd-status', card).textContent = t('driveNeedClient'); return; }
        google.accounts.oauth2.initTokenClient({
          client_id: state.driveClientId, scope: 'https://www.googleapis.com/auth/drive.file',
          callback: async (resp) => {
            if (!resp.access_token) return; driveToken = resp.access_token; $('#gd-status', card).textContent = '...';
            try { await syncWithGoogleDrive(); $('#gd-status', card).textContent = t('driveSynced'); }
            catch (err) { $('#gd-status', card).textContent = 'Best-effort sync: ' + err.message; }
          }
        }).requestAccessToken();
      };
    });
  }

  async function syncWithGoogleDrive() {
    if (!driveToken) return;
    const headers = { Authorization: `Bearer ${driveToken}` };
    const q = encodeURIComponent("name='Grimoire_Canvases' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}`, { headers }).then((r) => r.json());
    let folderId = res.files?.[0]?.id;
    if (!folderId) {
      const cr = await fetch('https://www.googleapis.com/drive/v3/files', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Grimoire_Canvases', mimeType: 'application/vnd.google-apps.folder' }) }).then((r) => r.json());
      folderId = cr.id;
    }
    const listQ = encodeURIComponent(`'${folderId}' in parents and mimeType='application/json' and trashed=false`);
    const remoteList = await fetch(`https://www.googleapis.com/drive/v3/files?q=${listQ}&fields=files(id,name)`, { headers }).then((r) => r.json());
    const remoteByName = new Map();
    for (const f of (remoteList.files || [])) {
      remoteByName.set(f.name, f.id);
      try {
        const rc = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`, { headers }).then((r) => r.json());
        if (rc?.id) {
          const idx = state.canvases.findIndex((c) => c.id === rc.id);
          if (idx === -1) state.canvases.push(rc); else if ((rc.updatedAt || 0) > (state.canvases[idx].updatedAt || 0)) state.canvases[idx] = rc;
        }
      } catch {}
    }
    persistState(true); renderCanvasList();
    for (const c of state.canvases) {
      try {
        const fileName = `${c.id}.json`, existingId = remoteByName.get(fileName);
        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(existingId ? { name: fileName } : { name: fileName, parents: [folderId] })], { type: 'application/json' }));
        form.append('file', new Blob([JSON.stringify(c)], { type: 'application/json' }));
        await fetch(existingId ? `https://www.googleapis.com/upload/drive/v3/files/${existingId}?uploadType=multipart` : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', { method: existingId ? 'PATCH' : 'POST', headers, body: form });
      } catch {}
    }
  }

  function closeAllPopovers() { $$('.floating-panel:not(.richtext-bar):not(.multi-select-bar)').forEach((p) => p.classList.add('hidden')); }
  function positionPopover(pop, left, top) {
    pop.classList.remove('hidden'); const vw = window.innerWidth, vh = window.innerHeight, r = pop.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(left, vw - r.width - 8)) + 'px'; pop.style.top = Math.max(58, Math.min(top, vh - r.height - 8)) + 'px';
  }

  function spawnBlock(opts) {
    const c = getActiveCanvas(); if (!c) return null;
    const pt = screenToWorld(window.innerWidth / 2, window.innerHeight / 2);
    const b = { id: uid(), x: pt.x - (opts.w || 300) / 2, y: pt.y - 60, width: opts.w || 300, height: opts.h || 'auto', zIndex: opts.isSection ? 1 : 10, locked: false, collapsed: false, isSection: !!opts.isSection, title: opts.title || 'Block', html: opts.html || '<p><br></p>', tables: opts.tables || [], images: opts.images || [], shapes: [], audios: [], sketches: [], bgColor: opts.bgColor || '', textColor: opts.textColor || '', borderColor: opts.borderColor || '', borderWidth: opts.borderWidth ?? 2, updatedAt: nowStr() };
    c.blocks.push(b); newlySpawnedBlockIds.add(b.id); selectedBlockId = b.id; return b;
  }

  function ensureTargetBlock() {
    const c = getActiveCanvas(); let b = c.blocks.find((x) => x.id === selectedBlockId) || c.blocks[0];
    if (!b) b = spawnBlock({ title: 'New Block', html: '' });
    return b;
  }

  window.handleGrimoireShare = () => {
    const payload = F().consumeAndroidShare(); if (!payload) return;
    if (!activeCanvasId) openCanvas(state.canvases[0].id);
    pushUndo();
    if (payload.type === 'text') spawnBlock({ title: 'Shared Note', html: `<p>${escHtml(payload.data)}</p>` });
    else if (payload.type === 'image') spawnBlock({ title: 'Shared Image', html: '', images: [{ id: uid(), src: payload.data, width: 260, height: 0, radius: 6, borderWidth: 0, fit: 'contain' }] });
    renderWorkspace(); persistState(true);
  };

  function bindEvents() {
    $('#lang-select').onchange = (e) => { state.lang = e.target.value; applyLanguage(); persistState(); };
    $('#menu-theme-btn').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; applyTheme(); persistState(); };
    $('#tb-theme').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; applyTheme(); persistState(); };
    $('#gdrive-btn').onclick = openDriveDialog;
    $('#backup-export-btn').onclick = () => F().exportBackup(state, (path) => showToast(t('savedToDownloads') + path));
    $('#backup-import-btn').onclick = () => $('#hidden-backup-input').click();
    $('#hidden-backup-input').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      F().importBackupFile(f, state, () => { persistState(true); renderCanvasList(); showToast(t('backupImported')); }, () => showToast(t('invalidBackup')));
      e.target.value = '';
    };
    $('#create-canvas-btn').onclick = () => { const c = createCanvasObject(); state.canvases.unshift(c); persistState(); openCanvas(c.id); };
    $('#tb-home').onclick = closeCanvasToMenu;
    $('#tb-new-block').onclick = () => { pushUndo(); spawnBlock({ title: 'Block' }); renderWorkspace(); persistState(); };
    $('#tb-shapes').onclick = (e) => {
      e.stopPropagation(); const pop = $('#shapes-popover'), was = pop.classList.contains('hidden'); closeAllPopovers();
      if (was) positionPopover(pop, e.currentTarget.getBoundingClientRect().left, e.currentTarget.getBoundingClientRect().bottom + 8);
    };
    $$('#shapes-popover .pop-item').forEach((btn) => { btn.onclick = () => { activeShapeDrawTool = btn.dataset.shape; $('#tb-shapes').classList.add('active'); ensureTargetBlock(); closeAllPopovers(); renderWorkspace(); }; });
    $('#tb-table').onclick = () => { pushUndo(); const b = ensureTargetBlock(); b.tables = b.tables || []; b.tables.push({ id: uid(), gridColor: '#9ca3af', rows: [['Header 1', 'Header 2', 'Header 3'], ['', '', ''], ['', '', '']] }); markBlockEdited(b); renderWorkspace(); persistState(); };
    $('#tb-connect').onclick = () => { connectMode = !connectMode; connectSource = null; $('#tb-connect').classList.toggle('active', connectMode); $('#workspace-view').classList.toggle('connect-mode', connectMode); };
    $('#tb-image').onclick = () => {
      const inp = $('#hidden-image-input');
      inp.onchange = (e) => {
        const file = e.target.files[0]; if (!file) return;
        const r = new FileReader(); r.onload = () => { pushUndo(); const b = ensureTargetBlock(); b.images = b.images || []; b.images.push({ id: uid(), src: r.result, width: 240, height: 0, radius: 6, borderWidth: 0, fit: 'contain' }); markBlockEdited(b); renderWorkspace(); persistState(); };
        r.readAsDataURL(file); inp.value = '';
      };
      inp.click();
    };
    $('#tb-templates').onclick = (e) => {
      e.stopPropagation(); const pop = $('#templates-popover'), was = pop.classList.contains('hidden'); closeAllPopovers();
      const cw = $('#custom-templates-list'); cw.innerHTML = '';
      (state.customTemplates || []).forEach((tpl) => {
        const btn = document.createElement('button'); btn.className = 'pop-item'; btn.textContent = '★ ' + tpl.title;
        btn.onclick = () => { pushUndo(); spawnBlock(JSON.parse(JSON.stringify(tpl))); closeAllPopovers(); renderWorkspace(); persistState(); };
        cw.appendChild(btn);
      });
      if (was) positionPopover(pop, e.currentTarget.getBoundingClientRect().left, e.currentTarget.getBoundingClientRect().bottom + 8);
    };
    $$('#templates-popover > .pop-item').forEach((btn) => {
      btn.onclick = () => {
        pushUndo(); const tpl = btn.dataset.tpl;
        if (tpl === 'section') spawnBlock({ title: btn.textContent, html: '', isSection: true, w: 460, h: 320 });
        else spawnBlock({ title: btn.textContent, html: tpl === 'checklist' ? '<ul><li>☐ Task 1</li><li>☐ Task 2</li></ul>' : tpl === 'twoCol' ? '<p><b>Summary:</b> ...</p><p><b>Details:</b> ...</p>' : '<p>...</p>' });
        closeAllPopovers(); renderWorkspace(); persistState();
      };
    });

    const pcBtn = $('#tb-paperclip');
    pcBtn.addEventListener('pointerdown', (e) => e.preventDefault());
    pcBtn.onclick = (e) => { e.stopPropagation(); openPaperclipPopover(); };
    $('#tb-locate').onclick = () => { const c = getActiveCanvas(); if (c?.blocks[0]) focusCameraOnBlock(c.blocks[0].id); };
    $('#tb-zoom-in').onclick = () => zoomAt(1.15, null, null, true);
    $('#tb-zoom-out').onclick = () => zoomAt(0.85, null, null, true);
    $('#tb-zoom-reset').onclick = () => { const c = getActiveCanvas(); if (c) zoomAt(1 / c.viewport.zoom, null, null, true); };
    $('#tb-export').onclick = (e) => { e.stopPropagation(); openExportPopover(); };
    $('#btn-undo').onclick = performUndo; $('#btn-redo').onclick = performRedo;

    $$('#richtext-bar .rt-btn[data-cmd]').forEach((btn) => { btn.onmousedown = (e) => e.preventDefault(); btn.onclick = () => { pushUndoDebounced(); document.execCommand(btn.dataset.cmd, false, null); }; });
    $('#rt-font').onchange = (e) => { pushUndoDebounced(); document.execCommand('fontName', false, e.target.value); };
    $('#rt-size').onchange = (e) => { pushUndoDebounced(); document.execCommand('fontSize', false, e.target.value); };
    $('#rt-color').oninput = (e) => {
      if (savedSelectionRange && document.contains(savedSelectionRange.commonAncestorContainer)) {
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(savedSelectionRange);
      }
      pushUndoDebounced(); document.execCommand('foreColor', false, e.target.value);
    };
    $('#rt-voice').onclick = () => F().toggleVoiceRecord($('#rt-voice'), () => { pushUndo(); return ensureTargetBlock(); }, (b) => { markBlockEdited(b); renderWorkspace(); persistState(); }, () => showToast(t('micDenied')));
    $('#rt-sketch').onclick = () => { pushUndo(); const b = ensureTargetBlock(); b.sketches = b.sketches || []; b.sketches.push({ id: uid(), dataUrl: '' }); markBlockEdited(b); renderWorkspace(); persistState(); };

    document.addEventListener('selectionchange', () => {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const r = sel.getRangeAt(0), node = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : r.commonAncestorContainer;
        if (node && node.closest('.g-rich-content')) savedSelectionRange = r.cloneRange();
      }
    });
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { if (e.shiftKey) performRedo(); else performUndo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') performRedo();
    });
    window.addEventListener('beforeunload', () => persistState(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden) persistState(true); });
  }

  async function init() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    const saved = await idb.get('app_state');
    if (saved && Array.isArray(saved.canvases)) state = saved; else state.canvases = [createCanvasObject()];
    applyTheme(); await loadLogoAsset(); bindEvents(); setupViewportInteractions(); applyLanguage();
    setTimeout(() => {
      $('#splash-screen').style.opacity = '0';
      setTimeout(() => { $('#splash-screen').classList.add('hidden'); $('#menu-view').classList.remove('hidden'); window.handleGrimoireShare(); }, 360);
    }, 1050);
  }

  init();
})();