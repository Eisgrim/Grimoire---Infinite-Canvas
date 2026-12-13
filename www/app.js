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
    del: `<svg ${SVG_ATTR} width="16" height="16"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
    gear: `<svg ${SVG_ATTR} width="14" height="14"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    group: `<svg ${SVG_ATTR} width="14" height="14"><rect x="3" y="3" width="18" height="18" rx="3" stroke-dasharray="3 2"/><rect x="7" y="7" width="4" height="4" rx="1"/><rect x="13" y="13" width="4" height="4" rx="1"/></svg>`,
    ungroup: `<svg ${SVG_ATTR} width="14" height="14"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M14 6h4v4M10 18H6v-4"/></svg>`
  };

  const TOOL_ICONS_SVG = {
    home: `<svg ${SVG_ATTR} width="18" height="18"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
    hand: `<svg ${SVG_ATTR} width="18" height="18"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
    newBlock: `<svg ${SVG_ATTR} width="18" height="18"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`,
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
      } catch {
        try {
          localStorage.setItem('grimoire_' + key, JSON.stringify(val));
        } catch {
          const now = Date.now();
          if (now - lastStorageWarnAt > 8000) {
            lastStorageWarnAt = now;
            showToast(t('storageFullWarn'));
          }
        }
      }
    }
  };

  let state = { lang: 'en', theme: 'light', canvases: [], customTemplates: [], driveClientId: '', deletedCanvasIds: [] };
  let activeCanvasId = null, selectedBlockId = null, multiSelectedIds = new Set();
  let handMode = false, connectMode = false, connectSource = null;
  let savedSelectionRange = null, activeRichBlockId = null, lastRichColor = '#4f46e5', logoTransparentDataUrl = null;
  let undoStack = [], redoStack = [], saveTimer = null, undoInputTimer = null, driveToken = null, cameraAnimRaf = null, lastStorageWarnAt = 0;
  const mediaVault = new Map();
  const newlySpawnedBlockIds = new Set();
  const lastBlockDims = new Map();
  const pendingResizedIds = new Set();
  let isResolvingLayout = false, resizeObsRaf = null, connRenderRaf = null, blockResizeObserver = null;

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
      const keys = ['home', 'hand', 'newBlock', 'table', 'connect', 'image', 'templates', 'paperclip', 'theme', 'locate', 'zoom', 'export'];
      return { title: dict.starterToolsTitle, html: '', table: { gridColor: '#9ca3af', rows: [[dict.toolColIcon, dict.toolColDesc], ...keys.map((k) => [TOOL_ICONS_SVG[k], dict.toolsDesc[k]])], hasHtmlCells: true } };
    }
    return { title: 'Note', html: '' };
  }

  function createStarterBlocks() {
    return [{ key: 'welcome', x: 40, y: 84, w: 340 }, { key: 'desc', x: 410, y: 84, w: 400 }, { key: 'hotkeys', x: 40, y: 340, w: 350 }, { key: 'tools', x: 420, y: 340, w: 430 }].map((s) => {
      const c = buildStarterContent(s.key);
      return { id: uid(), starterKey: s.key, edited: false, locked: false, collapsed: false, isSection: false, isGroup: false, groupLayout: 'free', parentGroupId: null, zIndex: 10, x: s.x, y: s.y, width: s.w, height: 'auto', manualWidth: false, manualHeight: false, title: c.title, html: c.html, tables: c.table ? [{ id: uid(), ...c.table }] : [], images: [], audios: [], sketches: [], bgColor: '', textColor: '', borderColor: '', borderWidth: 2, updatedAt: nowStr() };
    });
  }

  function reflowUntouchedStarterBlocks(c) {
    if (!c) return false;
    if (c.blocks.some((b) => b.starterKey && (b.edited || b._userMoved))) return false;
    const byKey = new Map();
    c.blocks.forEach((b) => {
      if (b.starterKey && !b.edited && !b._userMoved && !b.locked && !b.collapsed && !b.parentGroupId) {
        byKey.set(b.starterKey, b);
      }
    });
    if (!byKey.size) return false;
    let changed = false;
    const gap = 24;
    const wBlk = byKey.get('welcome');
    const dBlk = byKey.get('desc');
    const hBlk = byKey.get('hotkeys');
    const tBlk = byKey.get('tools');

    if (wBlk && dBlk) {
      const wDims = getBlockWorldDims(wBlk);
      const minDx = Math.round(wBlk.x + wDims.w + gap);
      if (dBlk.x < minDx) { dBlk.x = minDx; changed = true; }
    }
    const row1Top = wBlk ? wBlk.y : (dBlk ? dBlk.y : 84);
    const row1Bottom = Math.max(
      wBlk ? wBlk.y + getBlockWorldDims(wBlk).h : row1Top,
      dBlk ? dBlk.y + getBlockWorldDims(dBlk).h : row1Top
    );
    if (wBlk || dBlk) {
      const row2Y = Math.round(row1Bottom + gap);
      if (hBlk && hBlk.y !== row2Y) { hBlk.y = row2Y; changed = true; }
      if (tBlk && tBlk.y !== row2Y) { tBlk.y = row2Y; changed = true; }
    }
    if (hBlk && tBlk) {
      const hDims = getBlockWorldDims(hBlk);
      const minTx = Math.round(hBlk.x + hDims.w + gap);
      if (tBlk.x < minTx) { tBlk.x = minTx; changed = true; }
    }
    if (changed) {
      [wBlk, dBlk, hBlk, tBlk].forEach((blk) => {
        if (!blk) return;
        const dom = $(`.g-block[data-id="${blk.id}"]`);
        if (dom) { dom.style.left = blk.x + 'px'; dom.style.top = blk.y + 'px'; }
      });
    }
    return changed;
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

  // === ЕКОНОМНИЙ UNDO / REDO (ДЕДУПЛІКАЦІЯ МЕДІА З REF-COUNT GC) ===
  function quickStrHash(str) {
    let h = 2166136261;
    const step = Math.max(1, Math.floor(str.length / 256));
    for (let i = 0; i < str.length; i += step) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function collectRefsFromSnapshotStr(str, keepSet) {
    if (typeof str !== 'string') return;
    const re = /"__grimoireRef"\s*:\s*"([^"]+)"/g;
    let m;
    while ((m = re.exec(str))) keepSet.add(m[1]);
  }

  function pruneMediaVault() {
    if (mediaVault.size <= 150) return;
    const keep = new Set();
    undoStack.forEach((s) => collectRefsFromSnapshotStr(s, keep));
    redoStack.forEach((s) => collectRefsFromSnapshotStr(s, keep));
    for (const key of mediaVault.keys()) {
      if (!keep.has(key)) mediaVault.delete(key);
    }
  }

  function captureSnapshot(c) {
    pruneMediaVault();
    return JSON.stringify({ blocks: c.blocks, connections: c.connections }, (k, v) => {
      if (typeof v === 'string' && v.startsWith('data:') && v.length > 1024) {
        const ref = 'ref_' + v.length + '_' + quickStrHash(v) + '_' + v.slice(-12);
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

  // === ХЕЛПЕРИ ГРУПУВАННЯ БЛОКІВ ===
  function getDirectGroupChildren(c, groupId) {
    return (c?.blocks || []).filter((x) => x.parentGroupId === groupId);
  }

  function getGroupDescendants(c, groupId, visited = new Set()) {
    const out = new Set();
    if (!c || !groupId || visited.has(groupId)) return out;
    visited.add(groupId);
    getDirectGroupChildren(c, groupId).forEach((ch) => {
      if (!out.has(ch.id)) {
        out.add(ch.id);
        if (ch.isGroup) {
          getGroupDescendants(c, ch.id, visited).forEach((dId) => out.add(dId));
        }
      }
    });
    return out;
  }

  function getGroupDepth(c, b) {
    let depth = 0, cur = b, seen = new Set();
    while (cur && cur.parentGroupId && !seen.has(cur.id)) {
      seen.add(cur.id);
      const p = c.blocks.find((x) => x.id === cur.parentGroupId);
      if (!p) break;
      depth++;
      cur = p;
    }
    return depth;
  }

  function getEffectiveZ(c, b, seen = new Set()) {
    const baseZ = b.zIndex ?? (b.isSection ? 1 : 10);
    if (!c || !b.parentGroupId || seen.has(b.id)) return baseZ;
    seen.add(b.id);
    const p = c.blocks.find((x) => x.id === b.parentGroupId);
    if (!p) return baseZ;
    return Math.max(getEffectiveZ(c, p, seen) + 2, baseZ);
  }

  function isBlockHiddenByCollapsedGroup(c, b) {
    let cur = b, seen = new Set();
    while (cur && cur.parentGroupId && !seen.has(cur.id)) {
      seen.add(cur.id);
      const p = c.blocks.find((x) => x.id === cur.parentGroupId);
      if (!p) break;
      if (p.collapsed) return true;
      cur = p;
    }
    return false;
  }

  function getVisibleConnectionTargetId(c, blockId) {
    let cur = c.blocks.find((x) => x.id === blockId), seen = new Set();
    let visibleId = blockId;
    while (cur && cur.parentGroupId && !seen.has(cur.id)) {
      seen.add(cur.id);
      const p = c.blocks.find((x) => x.id === cur.parentGroupId);
      if (!p) break;
      if (p.collapsed) visibleId = p.id;
      cur = p;
    }
    return visibleId;
  }

  const MIN_BLOCK_GAP = 16;

  function getExactBlockDimensions(c, b, blockEl = null) {
    const dom = blockEl || $(`.g-block[data-id="${b.id}"]`);
    const cs = dom ? getComputedStyle(dom) : null;
    const rawW = cs ? parseFloat(cs.width) : NaN;
    const rawH = cs ? parseFloat(cs.height) : NaN;
    let w = Number.isFinite(rawW) && rawW > 0
      ? Math.round(rawW)
      : (dom ? Math.round(dom.offsetWidth) : (b.width === 'auto' ? 300 : Number(b.width) || 300));
    let h;
    if (b.collapsed) {
      h = Math.max(90, Math.round(b._lastExpandedH || (b.height === 'auto' ? 160 : Number(b.height) || 160)));
    } else {
      h = Number.isFinite(rawH) && rawH > 0
        ? Math.round(rawH)
        : (dom ? Math.round(dom.offsetHeight) : (b.height === 'auto' ? 160 : Number(b.height) || 160));
    }
    if (b.isGroup && !b.collapsed && c) {
      const visCh = getDirectGroupChildren(c, b.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch));
      if (visCh.length) {
        const reqW = Math.max(...visCh.map((ch) => ch.x + getBlockWorldDims(ch).w + 16)) - b.x;
        const reqH = Math.max(...visCh.map((ch) => ch.y + getBlockWorldDims(ch).h + 34)) - b.y;
        w = Math.max(w, Math.ceil(reqW));
        h = Math.max(h, Math.ceil(reqH));
      }
    }
    return { w: Math.max(160, Math.round(w)), h: Math.max(90, Math.round(h)) };
  }

  function getBlockWorldDims(b) {
    const dom = $(`.g-block[data-id="${b.id}"]`);
    if (dom) {
      const cs = getComputedStyle(dom);
      const cw = parseFloat(cs.width), ch = parseFloat(cs.height);
      const w = Number.isFinite(cw) && cw > 0 ? Math.ceil(cw) : dom.offsetWidth;
      const h = Number.isFinite(ch) && ch > 0 ? Math.ceil(ch) : dom.offsetHeight;
      return { w, h };
    }
    const w = b.width === 'auto' ? 300 : Number(b.width) || 300;
    const h = b.height === 'auto' ? 160 : Number(b.height) || 160;
    return { w, h };
  }

  function getStationaryMaxDims(c, b, refW, refH, excludeIds = null, gap = MIN_BLOCK_GAP) {
    if (!c || !b) return { maxW: 2400, maxH: 2400, rawMaxW: 2400, rawMaxH: 2400, minX: -Infinity, minY: -Infinity };
    const excl = excludeIds || new Set([b.id, ...(b.isGroup ? Array.from(getGroupDescendants(c, b.id)) : [])]);
    const obstacles = getSameScopeObstacles(c, b.parentGroupId || null, excl);
    let maxW = 2400, maxH = 2400, minX = -Infinity, minY = -Infinity;
    const bx = Math.round(b.x), by = Math.round(b.y);
    const w = Math.max(160, Math.round(refW));
    const h = Math.max(b.collapsed ? 32 : 90, Math.round(refH));

    obstacles.forEach((o) => {
      const yOverlap = by < o.y + o.h + gap && by + h + gap > o.y;
      if (yOverlap) {
        if (o.x >= bx + w - 2 || (o.x > bx && bx + w + gap > o.x)) {
          maxW = Math.min(maxW, Math.round(o.x - gap - bx));
        }
        if (o.x + o.w <= bx + 2) {
          minX = Math.max(minX, Math.round(o.x + o.w + gap));
        }
      }
      const xOverlap = bx < o.x + o.w + gap && bx + w + gap > o.x;
      if (xOverlap) {
        if (o.y >= by + h - 2 || (o.y > by && by + h + gap > o.y)) {
          maxH = Math.min(maxH, Math.round(o.y - gap - by));
        }
        if (o.y + o.h <= by + 2) {
          minY = Math.max(minY, Math.round(o.y + o.h + gap));
        }
      }
    });

    if (b.parentGroupId) {
      const p = c.blocks.find((x) => x.id === b.parentGroupId);
      if (p && (p.groupLayout || 'free') === 'free' && !p.collapsed) {
        const pd = getBlockWorldDims(p);
        const pExcl = new Set([...excl, p.id, ...getGroupDescendants(c, p.id)]);
        const pBounds = getStationaryMaxDims(c, p, pd.w, pd.h, pExcl, gap);
        if (Number.isFinite(pBounds.rawMaxW)) maxW = Math.min(maxW, Math.round(p.x + pBounds.rawMaxW - 16 - bx));
        if (Number.isFinite(pBounds.rawMaxH)) maxH = Math.min(maxH, Math.round(p.y + pBounds.rawMaxH - 34 - by));
        if (Number.isFinite(pBounds.minX)) minX = Math.max(minX, Math.round(pBounds.minX + 16));
        if (Number.isFinite(pBounds.minY)) minY = Math.max(minY, Math.round(pBounds.minY + 50));
      }
    }

    return {
      maxW: Math.max(160, maxW),
      maxH: Math.max(b.collapsed ? 32 : 90, maxH),
      rawMaxW: maxW,
      rawMaxH: maxH,
      minX,
      minY
    };
  }

  function clampBlockAutoBounds(c, b, dom, refW = null, refH = null) {
    if (!c || !b || !dom) return;
    if (b.collapsed) {
      dom.style.maxHeight = '';
      dom.classList.remove('clamped-h');
      if (b.width === 'auto') {
        const wd = getBlockWorldDims(b);
        const bw = getStationaryMaxDims(c, b, refW || wd.w, refH || dom.offsetHeight || 46);
        dom.style.maxWidth = Math.max(160, Math.min(560, bw.maxW)) + 'px';
      }
      return;
    }
    const visCh = (b.isGroup && (b.groupLayout || 'free') === 'free')
      ? getDirectGroupChildren(c, b.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch))
      : [];
    const reqW = visCh.length ? Math.max(...visCh.map((ch) => ch.x + getBlockWorldDims(ch).w + 16)) - b.x : 0;
    const curDims = getBlockWorldDims(b);
    const useW = refW || curDims.w;
    const useH = refH || curDims.h;

    if (b.width === 'auto') {
      const boundsW = getStationaryMaxDims(c, b, useW, useH);
      const baseMaxW = visCh.length ? Math.max(560, Math.ceil(reqW)) : 560;
      const effMaxW = Math.max(Math.max(160, Math.ceil(reqW)), Math.min(baseMaxW, boundsW.maxW));
      dom.style.maxWidth = effMaxW + 'px';
    }

    if (b.height === 'auto') {
      dom.style.maxHeight = '';
      dom.classList.remove('clamped-h');
      const afterW = Math.max(160, Math.ceil(parseFloat(getComputedStyle(dom).width) || dom.offsetWidth || useW));
      const natH = Math.ceil(parseFloat(getComputedStyle(dom).height) || dom.offsetHeight || 90);
      const boundsH = getStationaryMaxDims(c, b, afterW, Math.max(90, Math.min(useH, natH)));
      if (Number.isFinite(boundsH.maxH) && natH > boundsH.maxH) {
        const capH = Math.max(90, boundsH.maxH);
        if (dom.style.minHeight && parseFloat(dom.style.minHeight) > capH) {
          dom.style.minHeight = capH + 'px';
        }
        dom.style.maxHeight = capH + 'px';
        dom.classList.add('clamped-h');
      }
    } else {
      dom.style.maxHeight = '';
      dom.classList.remove('clamped-h');
    }
  }

  function applyBlockSizeStyles(c, b, dom) {
    if (!dom || !b) return;
    const prevDims = getBlockWorldDims(b);
    const isFixedH = b.height !== 'auto' && !b.collapsed;
    dom.classList.toggle('fixed-h', isFixedH);
    const visCh = (b.isGroup && !b.collapsed && (b.groupLayout || 'free') === 'free' && c)
      ? getDirectGroupChildren(c, b.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch))
      : [];
    const reqW = visCh.length ? Math.max(...visCh.map((ch) => ch.x + getBlockWorldDims(ch).w + 16)) - b.x : 0;
    const reqH = visCh.length ? Math.max(...visCh.map((ch) => ch.y + getBlockWorldDims(ch).h + 34)) - b.y : 0;
    const baseMinH = (!b.collapsed && b.height === 'auto' && Number(b.minAutoHeight) > 90)
      ? Math.round(Number(b.minAutoHeight))
      : 0;

    dom.style.width = b.width === 'auto' ? 'max-content' : b.width + 'px';
    dom.style.height = b.collapsed ? 'auto' : (b.height === 'auto' ? 'auto' : b.height + 'px');
    dom.style.maxWidth = b.width === 'auto' ? (visCh.length ? Math.max(560, Math.ceil(reqW)) + 'px' : '560px') : 'none';
    dom.style.maxHeight = '';
    dom.classList.remove('clamped-h');
    dom.style.minWidth = '';
    dom.style.minHeight = '';
    if (visCh.length) {
      if (b.width === 'auto') {
        dom.style.minWidth = Math.max(160, Math.ceil(reqW)) + 'px';
      } else if (Number(b.width) < reqW) {
        b.width = Math.ceil(reqW);
        dom.style.width = b.width + 'px';
      }
      if (b.height === 'auto') {
        dom.style.minHeight = Math.max(90, Math.ceil(reqH), baseMinH) + 'px';
      } else if (Number(b.height) < reqH) {
        b.height = Math.ceil(reqH);
        dom.style.height = b.height + 'px';
        dom.classList.add('fixed-h');
      }
    } else if (baseMinH > 90) {
      dom.style.minHeight = baseMinH + 'px';
    }
    if (c && (!b.isGroup || (b.groupLayout || 'free') === 'free')) {
      clampBlockAutoBounds(c, b, dom, prevDims.w, prevDims.h);
    }
  }

  function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh, gap = 0) {
    return ax < bx + bw + gap && ax + aw + gap > bx && ay < by + bh + gap && ay + ah + gap > by;
  }

  function shiftBlockTree(c, blk, dx, dy, updateDom = true) {
    if (!blk || (!dx && !dy)) return;
    blk.x = Math.round(blk.x + dx);
    blk.y = Math.round(blk.y + dy);
    if (updateDom) {
      const dom = $(`.g-block[data-id="${blk.id}"]`);
      if (dom) { dom.style.left = blk.x + 'px'; dom.style.top = blk.y + 'px'; }
    }
    if (blk.isGroup) {
      getGroupDescendants(c, blk.id).forEach((dId) => {
        const db = c.blocks.find((x) => x.id === dId);
        if (!db) return;
        db.x = Math.round(db.x + dx);
        db.y = Math.round(db.y + dy);
        if (updateDom) {
          const dDom = $(`.g-block[data-id="${db.id}"]`);
          if (dDom) { dDom.style.left = db.x + 'px'; dDom.style.top = db.y + 'px'; }
        }
      });
    }
  }

  function findOverlappingSiblings(c, blk, w, h, parentGroupId = null, excludeIds = null, gap = MIN_BLOCK_GAP) {
    if (!c) return [];
    const targetParent = parentGroupId || null;
    return c.blocks.filter((other) => {
      if (other.id === blk.id || (excludeIds && excludeIds.has(other.id))) return false;
      if ((other.parentGroupId || null) !== targetParent) return false;
      if (isBlockHiddenByCollapsedGroup(c, other)) return false;
      const od = getBlockWorldDims(other);
      return rectsOverlap(blk.x, blk.y, w, h, other.x, other.y, od.w, od.h, gap);
    });
  }

  function getSameScopeObstacles(c, scopeParentId, excludeIds = null, opts = null) {
    if (!c) return [];
    const scope = scopeParentId || null;
    const ignoreOpenContainers = !!(opts && opts.ignoreOpenContainers);
    return c.blocks
      .filter((other) => {
        if (excludeIds && excludeIds.has(other.id)) return false;
        if ((other.parentGroupId || null) !== scope) return false;
        if (isBlockHiddenByCollapsedGroup(c, other)) return false;
        if (ignoreOpenContainers && other.isGroup && !other.collapsed) return false;
        return true;
      })
      .map((other) => {
        const d = getBlockWorldDims(other);
        return { id: other.id, x: Math.round(other.x), y: Math.round(other.y), w: Math.ceil(d.w), h: Math.ceil(d.h), isGroup: !!other.isGroup };
      });
  }

  function smoothSlideDragPosition(prevX, prevY, targetX, targetY, w, h, obstacles, gap = MIN_BLOCK_GAP) {
    const sx = Math.round(prevX), sy = Math.round(prevY);
    const tx = Math.round(targetX), ty = Math.round(targetY);
    const isFree = (cx, cy) => !obstacles.some((o) => rectsOverlap(cx, cy, w, h, o.x, o.y, o.w, o.h, gap));
    if (isFree(tx, ty)) return { x: tx, y: ty, free: true };
    if (!isFree(sx, sy)) return { x: sx, y: sy, free: false };

    const sweepX = (ax, ay, destX) => {
      let x = destX;
      for (const o of obstacles) {
        if (ay < o.y + o.h + gap && ay + h + gap > o.y) {
          if (ax + w + gap <= o.x && x + w + gap > o.x) x = Math.min(x, o.x - w - gap);
          if (ax >= o.x + o.w + gap && x < o.x + o.w + gap) x = Math.max(x, o.x + o.w + gap);
        }
      }
      return Math.round(x);
    };
    const sweepY = (ax, ay, destY) => {
      let y = destY;
      for (const o of obstacles) {
        if (ax < o.x + o.w + gap && ax + w + gap > o.x) {
          if (ay + h + gap <= o.y && y + h + gap > o.y) y = Math.min(y, o.y - h - gap);
          if (ay >= o.y + o.h + gap && y < o.y + o.h + gap) y = Math.max(y, o.y + o.h + gap);
        }
      }
      return Math.round(y);
    };

    const candidates = [];
    // Path A: slide X then Y (and second X pass for rounded multi-block corners)
    const xA1 = sweepX(sx, sy, tx);
    const yA1 = sweepY(xA1, sy, ty);
    const xA2 = sweepX(xA1, yA1, tx);
    if (isFree(xA2, yA1)) candidates.push({ x: xA2, y: yA1 });
    else if (isFree(xA1, yA1)) candidates.push({ x: xA1, y: yA1 });

    // Path B: slide Y then X (and second Y pass)
    const yB1 = sweepY(sx, sy, ty);
    const xB1 = sweepX(sx, yB1, tx);
    const yB2 = sweepY(xB1, yB1, ty);
    if (isFree(xB1, yB2)) candidates.push({ x: xB1, y: yB2 });
    else if (isFree(xB1, yB1)) candidates.push({ x: xB1, y: yB1 });

    if (!candidates.length) return { x: sx, y: sy, free: true };
    candidates.sort((a, b) => {
      const da = Math.hypot(a.x - tx, a.y - ty), db = Math.hypot(b.x - tx, b.y - ty);
      if (Math.abs(da - db) > 0.5) return da - db;
      return Math.hypot(a.x - sx, a.y - sy) - Math.hypot(b.x - sx, b.y - sy);
    });
    return { x: candidates[0].x, y: candidates[0].y, free: true };
  }

  function projectOutOfObstacleList(obstacles, candX, candY, w, h, gap = MIN_BLOCK_GAP, refX = candX, refY = candY) {
    const isFree = (cx, cy) => !obstacles.some((o) => rectsOverlap(cx, cy, w, h, o.x, o.y, o.w, o.h, gap));
    const cx0 = Math.round(candX), cy0 = Math.round(candY);
    if (isFree(cx0, cy0)) return { x: cx0, y: cy0 };

    const candidates = [];
    const hitting = obstacles.filter((o) => rectsOverlap(cx0, cy0, w, h, o.x, o.y, o.w, o.h, gap));
    hitting.forEach((o) => {
      const xs = [o.x - w - gap, o.x + o.w + gap, cx0];
      const ys = [o.y - h - gap, o.y + o.h + gap, cy0];
      xs.forEach((px) => {
        ys.forEach((py) => {
          candidates.push({ x: Math.round(px), y: Math.round(py) });
        });
      });
    });

    let best = null, bestDist = Infinity;
    for (const pt of candidates) {
      if (!isFree(pt.x, pt.y)) continue;
      const d = Math.hypot(pt.x - refX, pt.y - refY);
      if (d < bestDist) { bestDist = d; best = pt; }
    }
    if (best) return best;

    let px = cx0, py = cy0;
    for (let pass = 0; pass < 10; pass++) {
      const hit = obstacles.find((o) => rectsOverlap(px, py, w, h, o.x, o.y, o.w, o.h, gap));
      if (!hit) break;
      const rL = (px + w + gap) - hit.x;
      const rR = (hit.x + hit.w + gap) - px;
      const rU = (py + h + gap) - hit.y;
      const rD = (hit.y + hit.h + gap) - py;
      const minS = Math.min(rL, rR, rU, rD);
      if (minS === rL) px -= rL;
      else if (minS === rR) px += rR;
      else if (minS === rU) py -= rU;
      else py += rD;
    }
    if (isFree(Math.round(px), Math.round(py))) return { x: Math.round(px), y: Math.round(py) };
    return null;
  }

  function projectOutOfObstacles(c, candX, candY, w, h, scopeParentId = null, excludeIds = null, gap = MIN_BLOCK_GAP, refX = candX, refY = candY, obsOpts = null) {
    const obstacles = getSameScopeObstacles(c, scopeParentId, excludeIds, obsOpts);
    const projected = projectOutOfObstacleList(obstacles, candX, candY, w, h, gap, refX, refY);
    if (projected) return projected;
    return findNonOverlappingPosition(c, refX, refY, w, h, scopeParentId, excludeIds, gap);
  }

  function clampResizeToObstacles(c, b, nx, ny, nw, nh, dir, excludeIds = null, gap = MIN_BLOCK_GAP) {
    const obstacles = getSameScopeObstacles(c, b.parentGroupId || null, excludeIds);
    let x = nx, y = ny, w = nw, h = nh;
    obstacles.forEach((o) => {
      const yOverlap = y < o.y + o.h + gap && y + h + gap > o.y;
      if (yOverlap) {
        if (dir.includes('e') && x < o.x && x + w + gap > o.x) {
          w = Math.max(160, Math.min(w, Math.round(o.x - gap - x)));
        }
        if (dir.includes('w') && x + w > o.x + o.w && x < o.x + o.w + gap) {
          const right = x + w;
          const minX = Math.min(right - 160, Math.round(o.x + o.w + gap));
          if (minX > x) { x = minX; w = right - x; }
        }
      }
      const xOverlap = x < o.x + o.w + gap && x + w + gap > o.x;
      if (xOverlap) {
        if (dir.includes('s') && y < o.y && y + h + gap > o.y) {
          h = Math.max(90, Math.min(h, Math.round(o.y - gap - y)));
        }
        if (dir.includes('n') && y + h > o.y + o.h && y < o.y + o.h + gap) {
          const bottom = y + h;
          const minY = Math.min(bottom - 90, Math.round(o.y + o.h + gap));
          if (minY > y) { y = minY; h = bottom - y; }
        }
      }
    });
    if (b.parentGroupId) {
      const p = c.blocks.find((x0) => x0.id === b.parentGroupId);
      if (p && (p.groupLayout || 'free') === 'free' && !p.collapsed) {
        const pd = getBlockWorldDims(p);
        const pExcl = new Set([...(excludeIds || []), p.id, ...getGroupDescendants(c, p.id)]);
        const pBounds = getStationaryMaxDims(c, p, pd.w, pd.h, pExcl, gap);
        if (dir.includes('e') && Number.isFinite(pBounds.rawMaxW)) {
          const maxRight = Math.round(p.x + pBounds.rawMaxW - 16);
          if (x + w > maxRight) w = Math.max(160, maxRight - x);
        }
        if (dir.includes('w') && Number.isFinite(pBounds.minX)) {
          const minLeft = Math.round(pBounds.minX + 16);
          if (x < minLeft) {
            const right = x + w;
            x = Math.min(right - 160, minLeft);
            w = right - x;
          }
        }
        if (dir.includes('s') && Number.isFinite(pBounds.rawMaxH)) {
          const maxBottom = Math.round(p.y + pBounds.rawMaxH - 34);
          if (y + h > maxBottom) h = Math.max(90, maxBottom - y);
        }
        if (dir.includes('n') && Number.isFinite(pBounds.minY)) {
          const minTop = Math.round(pBounds.minY + 50);
          if (y < minTop) {
            const bottom = y + h;
            y = Math.min(bottom - 90, minTop);
            h = bottom - y;
          }
        }
      }
    }
    return { x: Math.round(x), y: Math.round(y), w: Math.max(160, Math.round(w)), h: Math.max(90, Math.round(h)) };
  }

  function ensureContainerDoesNotOverlapSiblings(c, grp, updateDom = true) {
    if (!c || !grp) return false;
    const excl = new Set([grp.id, ...(grp.isGroup ? Array.from(getGroupDescendants(c, grp.id)) : [])]);
    const gd = getBlockWorldDims(grp);
    const scope = grp.parentGroupId || null;
    if (!findOverlappingSiblings(c, grp, gd.w, gd.h, scope, excl, MIN_BLOCK_GAP).length) return false;
    const freePos = projectOutOfObstacles(c, grp.x, grp.y, gd.w, gd.h, scope, excl, MIN_BLOCK_GAP, grp.x, grp.y);
    const dx = freePos.x - grp.x, dy = freePos.y - grp.y;
    if (!dx && !dy) return false;
    shiftBlockTree(c, grp, dx, dy, updateDom);
    return true;
  }

  function ensureContainerHierarchyFree(c, grp, updateDom = true, seen = new Set()) {
    if (!c || !grp || seen.has(grp.id)) return false;
    seen.add(grp.id);
    let changed = ensureContainerDoesNotOverlapSiblings(c, grp, updateDom);
    if (grp.parentGroupId) {
      const parent = c.blocks.find((x) => x.id === grp.parentGroupId);
      if (parent) {
        if (parent.groupLayout === 'column' || parent.groupLayout === 'grid') {
          if (applyContainerAutoLayout(c, parent, updateDom)) changed = true;
        } else if (fitGroupBoundsToBlock(parent, grp, c)) {
          changed = true;
        }
        if (ensureContainerHierarchyFree(c, parent, updateDom, seen)) changed = true;
      }
    }
    return changed;
  }

  function findNonOverlappingPosition(c, startX, startY, w, h, parentGroupId = null, excludeIds = null, gap = 22) {
    const sx = Math.round(startX), sy = Math.round(startY);
    if (!c) return { x: sx, y: sy };
    const scope = parentGroupId || null;
    const obstacles = c.blocks
      .filter((other) => (!excludeIds || !excludeIds.has(other.id)) && (other.parentGroupId || null) === scope && !isBlockHiddenByCollapsedGroup(c, other))
      .map((other) => {
        const d = getBlockWorldDims(other);
        return { x: other.x, y: other.y, w: d.w, h: d.h };
      });
    const isFree = (cx, cy) => !obstacles.some((o) => rectsOverlap(cx, cy, w, h, o.x, o.y, o.w, o.h, gap));
    if (isFree(sx, sy)) return { x: sx, y: sy };
    const step = 32;
    const maxRing = 20;
    const offsets = [];
    for (let ring = 1; ring <= maxRing; ring++) {
      for (let gx = -ring; gx <= ring; gx++) {
        for (let gy = -ring; gy <= ring; gy++) {
          if (Math.abs(gx) !== ring && Math.abs(gy) !== ring) continue;
          offsets.push({ gx, gy, dist: gx * gx + gy * gy });
        }
      }
    }
    offsets.sort((a, b) => a.dist - b.dist || (b.gy >= 0 ? -1 : 1) || (b.gx >= 0 ? -1 : 1));
    for (const o of offsets) {
      const cx = sx + o.gx * step;
      const cy = sy + o.gy * step;
      if (isFree(cx, cy)) return { x: cx, y: cy };
    }
    return { x: sx + 26, y: sy + 26 };
  }

  function resolveCollisions(c, anchorIds, gap = 16, opts = {}) {
    if (!c || !anchorIds || !anchorIds.length) return false;
    const firstAnchor = c.blocks.find((x) => x.id === anchorIds[0]);
    if (!firstAnchor) return false;
    const scopeParentId = firstAnchor.parentGroupId || null;
    const scopeBlocks = c.blocks.filter((x) => (x.parentGroupId || null) === scopeParentId && !isBlockHiddenByCollapsedGroup(c, x));
    if (scopeBlocks.length < 2) return false;

    const rects = new Map();
    scopeBlocks.forEach((blk) => {
      const d = getBlockWorldDims(blk);
      rects.set(blk.id, { blk, x: blk.x, y: blk.y, w: d.w, h: d.h });
    });

    const activeSet = new Set(anchorIds.filter((id) => rects.has(id)));
    if (!activeSet.size) return false;
    let changed = false;

    const moveItem = (item, dx, dy) => {
      if (!dx && !dy) return;
      item.x = Math.round(item.x + dx);
      item.y = Math.round(item.y + dy);
      shiftBlockTree(c, item.blk, dx, dy, true);
      changed = true;
    };

    const separatePair = (pusher, target) => {
      const rR = (pusher.x + pusher.w + gap) - target.x;
      const rL = (target.x + target.w + gap) - pusher.x;
      const rD = (pusher.y + pusher.h + gap) - target.y;
      const rU = (target.y + target.h + gap) - pusher.y;
      let dx = 0, dy = 0;
      if (opts.preferAxis === 'y') {
        const targetCenterY = target.y + target.h / 2;
        if (targetCenterY >= pusher.y + pusher.h * 0.25) {
          dy = rD;
        } else if (rU <= rD && targetCenterY < pusher.y) {
          dy = -rU;
        } else {
          dy = rD;
        }
      } else {
        const minShift = Math.min(rR, rL, rD, rU);
        if (minShift === rR) dx = rR;
        else if (minShift === rL) dx = -rL;
        else if (minShift === rD) dy = rD;
        else dy = -rU;
      }
      moveItem(target, dx, dy);
    };

    // Push unlocked anchors out of any locked obstacles first
    Array.from(activeSet).forEach((aId) => {
      const a = rects.get(aId);
      if (!a || a.blk.locked) return;
      for (let pass = 0; pass < 6; pass++) {
        let hitLocked = false;
        rects.forEach((other) => {
          if (other.blk.id === aId || !other.blk.locked) return;
          if (rectsOverlap(a.x, a.y, a.w, a.h, other.x, other.y, other.w, other.h, gap)) {
            separatePair(other, a);
            hitLocked = true;
          }
        });
        if (!hitLocked) break;
      }
    });

    // Cascade push-apart from activeSet outward
    for (let iter = 0; iter < 24; iter++) {
      let anyMoved = false;
      for (const aId of Array.from(activeSet)) {
        const a = rects.get(aId);
        if (!a) continue;
        for (const other of rects.values()) {
          if (other.blk.id === aId) continue;
          if (!rectsOverlap(a.x, a.y, a.w, a.h, other.x, other.y, other.w, other.h, gap)) continue;
          if (other.blk.locked) {
            if (!a.blk.locked) {
              separatePair(other, a);
              anyMoved = true;
            }
          } else {
            separatePair(a, other);
            activeSet.add(other.blk.id);
            anyMoved = true;
          }
        }
      }
      if (!anyMoved) break;
    }

    if (changed && scopeParentId) {
      const parentGrp = c.blocks.find((x) => x.id === scopeParentId);
      if (parentGrp) {
        scopeBlocks.forEach((ch) => fitGroupBoundsToBlock(parentGrp, ch, c));
      }
    }
    return changed;
  }

  function applyContainerAutoLayout(c, grp, updateDom = true, seen = new Set()) {
    if (!c || !grp || !grp.isGroup || grp.collapsed || seen.has(grp.id)) return false;
    const mode = grp.groupLayout || 'free';
    if (mode !== 'column' && mode !== 'grid') return false;
    seen.add(grp.id);
    const children = getDirectGroupChildren(c, grp.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch));
    if (!children.length) return false;

    const sorted = [...children];
    if (mode === 'column') {
      sorted.sort((a, b) => (a.y - b.y) || (a.x - b.x));
    } else {
      sorted.sort((a, b) => (Math.round(a.y / 60) - Math.round(b.y / 60)) || (a.x - b.x));
    }

    let topPad = 56;
    const grpDom = $(`.g-block[data-id="${grp.id}"]`);
    if (grpDom) {
      const hdr = $('.g-block-header', grpDom);
      if (hdr) topPad = Math.max(topPad, hdr.offsetHeight + 12);
      const bodyEl = $('.g-block-body', grpDom);
      if (bodyEl && hasBlockOwnContent(grp)) {
        const bodyTop = bodyEl.offsetTop;
        Array.from(bodyEl.children).forEach((chDom) => {
          if (chDom.classList.contains('g-group-drop-hint')) return;
          if (chDom.classList.contains('g-rich-content') && !chDom.textContent.trim()) return;
          topPad = Math.max(topPad, bodyTop + chDom.offsetTop + chDom.offsetHeight + 12);
        });
      }
    }

    const padX = 16, gap = MIN_BLOCK_GAP, padBottom = 34;
    let changed = false;

    if (mode === 'column') {
      let curY = grp.y + topPad;
      let maxW = grp.manualWidth && grp.width !== 'auto' ? 0 : 240;
      sorted.forEach((ch) => {
        const { w, h } = getBlockWorldDims(ch);
        const nx = Math.round(grp.x + padX), ny = Math.round(curY);
        if (ch.x !== nx || ch.y !== ny) {
          shiftBlockTree(c, ch, nx - ch.x, ny - ch.y, updateDom);
          changed = true;
        }
        curY += h + gap;
        maxW = Math.max(maxW, w);
      });
      const minNeedW = Math.max(160, Math.ceil(maxW + padX * 2));
      const minAutoW = (!grp.manualWidth && Number(grp.minAutoWidth) > 160) ? Math.round(Number(grp.minAutoWidth)) : 280;
      const targetW = (grp.manualWidth && grp.width !== 'auto')
        ? Math.max(minNeedW, Math.round(Number(grp.width) || minNeedW))
        : Math.max(minAutoW, minNeedW);
      const minNeedH = Math.max(90, Math.ceil(curY - gap + padBottom - grp.y));
      const minAutoH = (!grp.manualHeight && Number(grp.minAutoHeight) > 90) ? Math.round(Number(grp.minAutoHeight)) : 160;
      const targetH = (grp.manualHeight && grp.height !== 'auto')
        ? Math.max(minNeedH, Math.round(Number(grp.height) || minNeedH))
        : Math.max(minAutoH, minNeedH);
      if (grp.width !== targetW || grp.height !== targetH) {
        grp.width = targetW; grp.height = targetH;
        if (grpDom) { grpDom.style.width = targetW + 'px'; grpDom.style.height = targetH + 'px'; grpDom.classList.add('fixed-h'); }
        changed = true;
      }
    } else {
      const baseAvail = grp.width === 'auto' ? 560 : Math.max(160, Number(grp.width) || 560);
      const innerW = baseAvail - padX * 2;
      let curX = grp.x + padX, curY = grp.y + topPad, rowH = 0, maxRight = grp.x + padX;
      sorted.forEach((ch) => {
        const { w, h } = getBlockWorldDims(ch);
        if (curX > grp.x + padX && (curX + w) > (grp.x + padX + innerW)) {
          curX = grp.x + padX;
          curY += rowH + gap;
          rowH = 0;
        }
        const nx = Math.round(curX), ny = Math.round(curY);
        if (ch.x !== nx || ch.y !== ny) {
          shiftBlockTree(c, ch, nx - ch.x, ny - ch.y, updateDom);
          changed = true;
        }
        curX += w + gap;
        rowH = Math.max(rowH, h);
        maxRight = Math.max(maxRight, curX - gap);
      });
      const minNeedW = Math.max(160, Math.ceil(maxRight + padX - grp.x));
      const minAutoW = (!grp.manualWidth && Number(grp.minAutoWidth) > 160) ? Math.round(Number(grp.minAutoWidth)) : 320;
      const targetW = (grp.manualWidth && grp.width !== 'auto')
        ? Math.max(minNeedW, Math.round(Number(grp.width) || minNeedW))
        : Math.max(minAutoW, minNeedW);
      const minNeedH = Math.max(90, Math.ceil(curY + rowH + padBottom - grp.y));
      const minAutoH = (!grp.manualHeight && Number(grp.minAutoHeight) > 90) ? Math.round(Number(grp.minAutoHeight)) : 160;
      const targetH = (grp.manualHeight && grp.height !== 'auto')
        ? Math.max(minNeedH, Math.round(Number(grp.height) || minNeedH))
        : Math.max(minAutoH, minNeedH);
      if (grp.width !== targetW || grp.height !== targetH) {
        grp.width = targetW; grp.height = targetH;
        if (grpDom) { grpDom.style.width = targetW + 'px'; grpDom.style.height = targetH + 'px'; grpDom.classList.add('fixed-h'); }
        changed = true;
      }
    }

    if (grp.parentGroupId) {
      const outer = c.blocks.find((x) => x.id === grp.parentGroupId);
      if (outer) {
        if (outer.groupLayout === 'column' || outer.groupLayout === 'grid') {
          if (applyContainerAutoLayout(c, outer, updateDom, seen)) changed = true;
        } else if (fitGroupBoundsToBlock(outer, grp, c)) {
          changed = true;
        }
      }
    }
    return changed;
  }

  function bringBlockToFrontInPlace(c, b, seen = new Set()) {
    if (!c || !b || seen.has(b.id)) return;
    seen.add(b.id);
    if (b.parentGroupId) {
      const parent = c.blocks.find((x) => x.id === b.parentGroupId);
      if (parent) bringBlockToFrontInPlace(c, parent, seen);
    }
    const scope = b.parentGroupId || null;
    const siblings = c.blocks.filter((x) => x.id !== b.id && (x.parentGroupId || null) === scope);
    if (!siblings.length) return;
    const maxSibZ = siblings.reduce((mx, x) => Math.max(mx, getEffectiveZ(c, x)), 10);
    const curZ = getEffectiveZ(c, b);
    if (curZ > maxSibZ) return;
    b.zIndex = maxSibZ + 1;
    const dom = $(`.g-block[data-id="${b.id}"]`);
    if (dom) dom.style.zIndex = getEffectiveZ(c, b);
    if (b.isGroup) {
      getGroupDescendants(c, b.id).forEach((dId) => {
        const db = c.blocks.find((x) => x.id === dId);
        if (!db) return;
        const dDom = $(`.g-block[data-id="${db.id}"]`);
        if (dDom) dDom.style.zIndex = getEffectiveZ(c, db);
      });
    }
  }

  function findDropTargetGroup(c, draggedBlock, cx, cy, excludeIds, ptrWorld = null) {
    const dDims = getBlockWorldDims(draggedBlock);
    const dArea = Math.max(1, dDims.w * dDims.h);
    const candidates = c.blocks.filter((g) => {
      if (!g.isGroup || g.collapsed || g.id === draggedBlock.id) return false;
      if (excludeIds && excludeIds.has(g.id)) return false;
      if (isBlockHiddenByCollapsedGroup(c, g)) return false;
      const { w, h } = getBlockWorldDims(g);
      const inBounds = (px, py) => px >= g.x && px <= g.x + w && py >= g.y && py <= g.y + h;
      if (inBounds(cx, cy) || (ptrWorld && inBounds(ptrWorld.x, ptrWorld.y))) return true;
      if ((draggedBlock.parentGroupId || null) === g.id) return false;
      const ox = Math.max(0, Math.min(draggedBlock.x + dDims.w, g.x + w) - Math.max(draggedBlock.x, g.x));
      const oy = Math.max(0, Math.min(draggedBlock.y + dDims.h, g.y + h) - Math.max(draggedBlock.y, g.y));
      const overlap = ox * oy;
      return overlap > 0 && overlap >= Math.min(dArea, w * h) * 0.35;
    });
    if (!candidates.length) return null;
    candidates.sort((a, b) => {
      const da = getGroupDepth(c, a), db = getGroupDepth(c, b);
      if (da !== db) return db - da;
      return getEffectiveZ(c, b) - getEffectiveZ(c, a);
    });
    return candidates[0];
  }

  function fitGroupBoundsToBlock(groupBlock, childBlock, c = null, seen = new Set()) {
    if (!groupBlock || !childBlock || seen.has(groupBlock.id)) return false;
    seen.add(groupBlock.id);
    const gDims = getBlockWorldDims(groupBlock);
    const cDims = getBlockWorldDims(childBlock);
    let cMinX = childBlock.x, cMinY = childBlock.y;
    let cMaxX = childBlock.x + cDims.w, cMaxY = childBlock.y + cDims.h;
    if (c && childBlock.isGroup && !childBlock.collapsed) {
      getGroupDescendants(c, childBlock.id).forEach((dId) => {
        const db = c.blocks.find((x) => x.id === dId);
        if (!db || isBlockHiddenByCollapsedGroup(c, db)) return;
        const dd = getBlockWorldDims(db);
        cMinX = Math.min(cMinX, db.x); cMinY = Math.min(cMinY, db.y);
        cMaxX = Math.max(cMaxX, db.x + dd.w); cMaxY = Math.max(cMaxY, db.y + dd.h);
      });
    }
    const pad = 16;
    const padBottom = 34;
    const headerPad = 50;
    let changed = false;

    if (cMinY < groupBlock.y + headerPad) {
      const shiftTop = (groupBlock.y + headerPad) - cMinY;
      groupBlock.y = Math.round(groupBlock.y - shiftTop);
      groupBlock.height = Math.round(gDims.h + shiftTop);
      changed = true;
    }
    if (cMinX < groupBlock.x + pad) {
      const shiftLeft = (groupBlock.x + pad) - cMinX;
      groupBlock.x = Math.round(groupBlock.x - shiftLeft);
      groupBlock.width = Math.round(gDims.w + shiftLeft);
      changed = true;
    }
    const curW = groupBlock.width === 'auto' ? gDims.w : Number(groupBlock.width) || gDims.w;
    const curH = groupBlock.height === 'auto' ? gDims.h : Number(groupBlock.height) || gDims.h;
    const rightOverflow = (cMaxX + pad) - (groupBlock.x + curW);
    if (rightOverflow > 0) {
      groupBlock.width = Math.round(curW + rightOverflow);
      changed = true;
    }
    const bottomOverflow = (cMaxY + padBottom) - (groupBlock.y + curH);
    if (bottomOverflow > 0) {
      groupBlock.height = Math.round(curH + bottomOverflow);
      changed = true;
    }
    if ((childBlock.zIndex ?? 10) <= (groupBlock.zIndex ?? 10)) {
      childBlock.zIndex = (groupBlock.zIndex ?? 10) + 1;
      changed = true;
    }
    if (changed) {
      const gDom = $(`.g-block[data-id="${groupBlock.id}"]`);
      if (gDom) {
        gDom.style.left = groupBlock.x + 'px';
        gDom.style.top = groupBlock.y + 'px';
        if (groupBlock.width !== 'auto') gDom.style.width = groupBlock.width + 'px';
        if (groupBlock.height !== 'auto' && !groupBlock.collapsed) { gDom.style.height = groupBlock.height + 'px'; gDom.classList.add('fixed-h'); }
      }
    }
    if (c && groupBlock.parentGroupId) {
      const outer = c.blocks.find((x) => x.id === groupBlock.parentGroupId);
      if (outer && fitGroupBoundsToBlock(outer, groupBlock, c, seen)) changed = true;
    }
    return changed;
  }

  function hasBlockOwnContent(b) {
    const cleanText = (b.html || '').replace(/<[^>]*>/g, '').trim();
    return Boolean(cleanText || (b.tables && b.tables.length) || (b.images && b.images.length) || (b.audios && b.audios.length) || (b.sketches && b.sketches.length));
  }

  function ungroupBlockById(groupId) {
    const c = getActiveCanvas(); if (!c) return;
    const grp = c.blocks.find((x) => x.id === groupId); if (!grp) return;
    pushUndo();
    const fallbackParent = grp.parentGroupId || null;
    c.blocks.forEach((x) => {
      if (x.parentGroupId === groupId) x.parentGroupId = fallbackParent;
    });
    if (hasBlockOwnContent(grp)) {
      grp.isGroup = false;
    } else {
      c.blocks = c.blocks.filter((x) => x.id !== groupId);
      c.connections = c.connections.filter((cn) => cn.from.blockId !== groupId && cn.to.blockId !== groupId);
      if (selectedBlockId === groupId) selectedBlockId = null;
    }
    closeAllPopovers();
    renderWorkspace();
    persistState();
  }

  function fitGroupToContents(groupId) {
    const c = getActiveCanvas(); if (!c) return;
    const grp = c.blocks.find((x) => x.id === groupId); if (!grp || !grp.isGroup) return;
    const descIds = getGroupDescendants(c, groupId);
    const children = c.blocks.filter((x) => descIds.has(x.id) && !isBlockHiddenByCollapsedGroup(c, x));
    if (!children.length) return;
    pushUndo();
    if (grp.collapsed) grp.collapsed = false;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    children.forEach((ch) => {
      const { w, h } = getBlockWorldDims(ch);
      minX = Math.min(minX, ch.x); minY = Math.min(minY, ch.y);
      maxX = Math.max(maxX, ch.x + w); maxY = Math.max(maxY, ch.y + h);
    });
    const padX = 20, padTop = 56, padBottom = 34;
    grp.x = Math.round(minX - padX);
    grp.y = Math.round(minY - padTop);
    grp.width = Math.max(280, Math.round(maxX - minX + padX * 2));
    grp.height = Math.max(160, Math.round(maxY - minY + padTop + padBottom));
    if (grp.groupLayout === 'column' || grp.groupLayout === 'grid') {
      grp.manualWidth = false; grp.manualHeight = false;
      applyContainerAutoLayout(c, grp, false);
    } else {
      grp.manualWidth = true; grp.manualHeight = true;
    }
    if (grp.parentGroupId) {
      const p = c.blocks.find((x) => x.id === grp.parentGroupId);
      if (p) fitGroupBoundsToBlock(p, grp, c);
    }
    ensureContainerHierarchyFree(c, grp, false);
    closeAllPopovers();
    renderWorkspace();
    persistState();
  }

  function groupSelectedBlocks() {
    const c = getActiveCanvas(); if (!c) return;
    const selected = c.blocks.filter((b) => multiSelectedIds.has(b.id));
    if (selected.length < 2) return;
    pushUndo();
    const selSet = new Set(selected.map((b) => b.id));
    const topSelected = selected.filter((b) => !b.parentGroupId || !selSet.has(b.parentGroupId));
    const firstParent = topSelected[0]?.parentGroupId || null;
    const commonParent = firstParent && topSelected.every((b) => (b.parentGroupId || null) === firstParent) ? firstParent : null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    selected.forEach((b) => {
      const { w, h } = getBlockWorldDims(b);
      minX = Math.min(minX, b.x); minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + w); maxY = Math.max(maxY, b.y + h);
    });
    const padX = 22, padTop = 58, padBottom = 34;
    const outerParent = commonParent ? c.blocks.find((x) => x.id === commonParent) : null;
    const grpZ = outerParent
      ? getEffectiveZ(c, outerParent) + 1
      : c.blocks.reduce((mx, blk) => Math.max(mx, getEffectiveZ(c, blk)), 10) + 1;
    const grp = {
      id: uid(),
      x: Math.round(minX - padX),
      y: Math.round(minY - padTop),
      width: Math.max(320, Math.round(maxX - minX + padX * 2)),
      height: Math.max(180, Math.round(maxY - minY + padTop + padBottom)),
      zIndex: grpZ,
      locked: false,
      collapsed: false,
      isSection: false,
      isGroup: true,
      groupLayout: 'free',
      parentGroupId: commonParent,
      title: t('tplGroup'),
      html: '<p><br></p>',
      tables: [], images: [], audios: [], sketches: [],
      bgColor: '', textColor: '', borderColor: '', borderWidth: 2, highlightColor: '',
      updatedAt: nowStr()
    };
    topSelected.forEach((b) => {
      b.parentGroupId = grp.id;
      if ((b.zIndex ?? 10) <= grp.zIndex) b.zIndex = grp.zIndex + 2;
    });
    c.blocks.push(grp);
    if (commonParent) {
      const outer = c.blocks.find((x) => x.id === commonParent);
      if (outer) fitGroupBoundsToBlock(outer, grp, c);
    }
    ensureContainerHierarchyFree(c, grp, false);
    newlySpawnedBlockIds.add(grp.id);
    multiSelectedIds.clear();
    selectedBlockId = grp.id;
    renderWorkspace();
    persistState();
  }

  function cloneBlocksWithGroups(c, seedBlocks, offset = 30) {
    const toClone = new Map();
    const collect = (b) => {
      if (!b || toClone.has(b.id)) return;
      toClone.set(b.id, b);
      if (b.isGroup) getDirectGroupChildren(c, b.id).forEach(collect);
    };
    seedBlocks.forEach(collect);
    const idMap = new Map();
    toClone.forEach((_, oldId) => idMap.set(oldId, uid()));
    const maxZ = c.blocks.reduce((mx, blk) => Math.max(mx, getEffectiveZ(c, blk)), 10);
    const minOrigZ = Math.min(...Array.from(toClone.values()).map((o) => o.zIndex ?? 10));
    const zShift = Math.max(1, maxZ + 1 - minOrigZ);
    let dx = offset, dy = offset;
    const origArr = Array.from(toClone.values());
    const topRoots = origArr.filter((o) => !o.parentGroupId || !toClone.has(o.parentGroupId));
    if (topRoots.length) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      origArr.forEach((o) => {
        const d = getBlockWorldDims(o);
        minX = Math.min(minX, o.x); minY = Math.min(minY, o.y);
        maxX = Math.max(maxX, o.x + d.w); maxY = Math.max(maxY, o.y + d.h);
      });
      const rootScope = topRoots.every((r) => (r.parentGroupId || null) === (topRoots[0].parentGroupId || null)) ? (topRoots[0].parentGroupId || null) : null;
      const freePos = findNonOverlappingPosition(c, minX + offset, minY + offset, Math.max(160, maxX - minX), Math.max(90, maxY - minY), rootScope, null, 20);
      dx = freePos.x - minX;
      dy = freePos.y - minY;
    }
    const clones = [];
    toClone.forEach((orig) => {
      const copy = JSON.parse(JSON.stringify(orig));
      copy.id = idMap.get(orig.id);
      copy.x += dx; copy.y += dy;
      copy.locked = false;
      if (!copy.isSection) copy.zIndex = (orig.zIndex ?? 10) + zShift;
      copy.parentGroupId = orig.parentGroupId && idMap.has(orig.parentGroupId) ? idMap.get(orig.parentGroupId) : (orig.parentGroupId || null);
      clones.push(copy);
    });
    return clones;
  }

  // === МЕНЮ ПОЛОТЕН ===
  function createCanvasObject(name) {
    return { id: uid(), name: name || t('untitledCanvas'), icon: { type: 'char', value: 'G', bg: '#4f46e5' }, viewport: { x: 0, y: 0, zoom: 1 }, blocks: createStarterBlocks(), connections: [], updatedAt: Date.now() };
  }

  function renderCanvasIconHTML(icon) {
    if (!icon) return `<div class="canvas-icon-circle" style="background:#4f46e5;color:#fff">G</div>`;
    if (icon.type === 'image' && icon.value && F().isSafeImageSrc(icon.value)) return `<div class="canvas-icon-circle"><img src="${escHtml(icon.value)}" alt=""></div>`;
    const safeBg = F().sanitizeColor(icon.bg, '#4f46e5');
    if (icon.type === 'color') return `<div class="canvas-icon-circle" style="background:${escHtml(safeBg)}"></div>`;
    return `<div class="canvas-icon-circle" style="background:${escHtml(safeBg)};color:#fff">${escHtml((icon.value || 'G').slice(0, 2))}</div>`;
  }

  function renderCanvasList() {
    const wrap = $('#canvas-list'); wrap.innerHTML = '';
    state.canvases.forEach((c) => {
      const card = document.createElement('div'); card.className = 'canvas-card';
      card.innerHTML = `${renderCanvasIconHTML(c.icon)}<div class="canvas-card-info"><div class="canvas-card-title"></div><div class="canvas-card-meta">${(c.blocks || []).length} ${t('blocksCount')}</div></div><div class="canvas-card-actions"><button class="icon-mini-btn" data-act="rename" title="${t('rename')}">${ICON_SVG.rename}</button><button class="icon-mini-btn" data-act="icon" title="${t('icon')}">${ICON_SVG.iconEdit}</button><button class="icon-mini-btn" data-act="dup" title="${t('duplicate')}">${ICON_SVG.dup}</button><button class="icon-mini-btn" data-act="del" title="${t('delete')}">${ICON_SVG.del}</button></div>`;
      $('.canvas-card-title', card).textContent = c.name;
      card.onclick = (e) => {
        const btn = e.target.closest('.icon-mini-btn');
        if (!btn) { openCanvas(c.id); return; }
        e.stopPropagation();
        const act = btn.dataset.act;
        if (act === 'rename') openRenameDialog(c);
        else if (act === 'icon') openIconDialog(c);
        else if (act === 'dup') { const copy = JSON.parse(JSON.stringify(c)); copy.id = uid(); copy.name += t('copySuffix'); copy.updatedAt = Date.now(); state.canvases.unshift(copy); persistState(); renderCanvasList(); }
        else if (act === 'del') openDeleteCanvasDialog(c);
      };
      wrap.appendChild(card);
    });
  }

  function showDialog(html, onBind) {
    const dlg = $('#app-dialog'), card = $('#dialog-card');
    card.innerHTML = html; dlg.classList.remove('hidden');
    const close = () => {
      dlg.classList.add('hidden');
      document.removeEventListener('keydown', onEsc);
      dlg.onclick = null;
    };
    const onEsc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onEsc);
    dlg.onclick = (e) => { if (e.target === dlg) close(); };
    onBind(card, close);
  }

  function openDeleteCanvasDialog(canvas) {
    showDialog(`<h3 style="margin:0">${t('delete')}</h3><p style="margin:0;color:var(--text-muted)">${escHtml(canvas.name)} — ${t('confirmDeleteCanvas')}</p><div style="display:flex;justify-content:flex-end;gap:8px"><button id="dlg-cancel" class="ui-btn">${t('cancel')}</button><button id="dlg-del" class="ui-btn danger">${t('delete')}</button></div>`, (card, close) => {
      $('#dlg-cancel', card).onclick = close;
      $('#dlg-del', card).onclick = () => {
        state.deletedCanvasIds = state.deletedCanvasIds || [];
        if (!state.deletedCanvasIds.includes(canvas.id)) state.deletedCanvasIds.push(canvas.id);
        state.canvases = state.canvases.filter((x) => x.id !== canvas.id);
        if (!state.canvases.length) state.canvases.push(createCanvasObject());
        persistState(true); renderCanvasList(); close();
      };
    });
  }

  function openRenameDialog(canvas) {
    showDialog(`<h3 style="margin:0">${t('rename')}</h3><input id="dlg-name" class="dialog-input"><div style="display:flex;justify-content:flex-end;gap:8px"><button id="dlg-cancel" class="ui-btn">${t('cancel')}</button><button id="dlg-ok" class="ui-btn primary">${t('save')}</button></div>`, (card, close) => {
      const inp = $('#dlg-name', card); inp.value = canvas.name; inp.focus(); inp.select();
      const submit = () => { canvas.name = inp.value.trim() || canvas.name; persistState(); renderCanvasList(); close(); };
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
      $('#dlg-cancel', card).onclick = close;
      $('#dlg-ok', card).onclick = submit;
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
        inp.onchange = async (e) => {
          const file = e.target.files[0]; if (!file) return;
          try {
            const url = await F().readImageAsOptimizedDataUrl(file, 256, 0.85);
            canvas.icon = { type: 'image', value: url }; persistState(); renderCanvasList(); close();
          } catch {}
          inp.value = '';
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

  function setHandMode(active) {
    handMode = !!active;
    const tbHand = $('#tb-hand');
    if (tbHand) tbHand.classList.toggle('active', handMode);
    const ws = $('#workspace-view');
    if (ws) ws.classList.toggle('hand-mode', handMode);
    if (handMode) {
      connectMode = false; connectSource = null; activeRichBlockId = null;
      $('#tb-connect').classList.remove('active');
      if (ws) ws.classList.remove('connect-mode');
      $('#richtext-bar').classList.add('hidden');
      $('#multi-select-bar').classList.add('hidden');
      multiSelectedIds.clear();
      selectedBlockId = null;
      $$('.g-block.selected, .g-block.multi-selected').forEach((n) => n.classList.remove('selected', 'multi-selected'));
      closeAllPopovers();
      if (document.activeElement && document.activeElement.closest('.g-block')) {
        try { document.activeElement.blur(); } catch {}
      }
    }
    $$('.g-block-title, .g-rich-content').forEach((el) => {
      el.contentEditable = handMode ? 'false' : 'true';
    });
    $$('.g-table td, .g-table th').forEach((cell) => {
      if (cell.dataset.editableCell === '1') cell.contentEditable = handMode ? 'false' : 'true';
    });
  }

  function openCanvas(id) {
    stopCameraAnim(); activeCanvasId = id; selectedBlockId = null; multiSelectedIds.clear();
    undoStack = []; redoStack = []; setHandMode(false); connectMode = false; connectSource = null; activeRichBlockId = null;
    $('#tb-connect').classList.remove('active');
    $('#workspace-view').classList.remove('connect-mode', 'xray-mode', 'hand-mode'); $('#multi-select-bar').classList.add('hidden');
    $('#menu-view').classList.add('hidden'); $('#workspace-view').classList.remove('hidden');
    const c = getActiveCanvas(); if (c && !c.viewport) c.viewport = { x: 0, y: 0, zoom: 1 };
    renderWorkspace();
  }

  function closeCanvasToMenu() {
    stopCameraAnim(); setHandMode(false); persistState(true); closeAllPopovers();
    $('#richtext-bar').classList.add('hidden'); $('#multi-select-bar').classList.add('hidden');
    activeCanvasId = null; activeRichBlockId = null; $('#workspace-view').classList.add('hidden'); $('#menu-view').classList.remove('hidden');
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
    bar.innerHTML = `<b>${multiSelectedIds.size} ${t('multiSelected')}</b><button class="ui-btn small primary" id="ms-group">${ICON_SVG.group} ${t('groupBlocks')}</button><button class="ui-btn small" id="ms-al-l">${t('alignLeft')}</button><button class="ui-btn small" id="ms-al-t">${t('alignTop')}</button><label class="custom-color-chip" title="${t('blockBg')}"><span class="custom-color-chip-dot" id="ms-col-dot" style="background:${state.theme==='dark'?'#1b1e24':'#ffffff'}"></span><span>${t('blockBg')}</span><input type="color" id="ms-col" value="${state.theme==='dark'?'#1b1e24':'#ffffff'}"></label><button class="ui-btn small" id="ms-dup">${t('duplicate')}</button><button class="ui-btn small danger" id="ms-del">${t('delete')}</button>`;
    const c = getActiveCanvas(), getSel = () => c.blocks.filter((b) => multiSelectedIds.has(b.id));
    $('#ms-group', bar).onclick = groupSelectedBlocks;
    $('#ms-al-l', bar).onclick = () => { pushUndo(); const bs = getSel(), mx = Math.min(...bs.map((b) => b.x)); bs.forEach((b) => { if (!b.locked) b.x = mx; }); renderWorkspace(); persistState(); };
    $('#ms-al-t', bar).onclick = () => { pushUndo(); const bs = getSel(), my = Math.min(...bs.map((b) => b.y)); bs.forEach((b) => { if (!b.locked) b.y = my; }); renderWorkspace(); persistState(); };
    $('#ms-col', bar).oninput = (e) => {
      pushUndoDebounced();
      const val = e.target.value;
      const dot = $('#ms-col-dot', bar); if (dot) dot.style.background = val;
      getSel().forEach((b) => {
        b.bgColor = val;
        const dom = $(`.g-block[data-id="${b.id}"]`);
        if (dom) dom.style.background = val;
      });
      persistState();
    };
    $('#ms-dup', bar).onclick = () => {
      pushUndo();
      const copies = cloneBlocksWithGroups(c, getSel(), 30);
      c.blocks.push(...copies);
      multiSelectedIds = new Set(copies.map((x) => x.id));
      renderWorkspace(); persistState();
    };
    $('#ms-del', bar).onclick = () => {
      pushUndo();
      const delSet = new Set(multiSelectedIds);
      getSel().forEach((b) => { if (b.isGroup) getGroupDescendants(c, b.id).forEach((dId) => delSet.add(dId)); });
      c.blocks = c.blocks.filter((b) => !delSet.has(b.id));
      c.connections = c.connections.filter((cn) => !delSet.has(cn.from.blockId) && !delSet.has(cn.to.blockId));
      multiSelectedIds.clear();
      if (selectedBlockId && delSet.has(selectedBlockId)) selectedBlockId = null;
      if (activeRichBlockId && delSet.has(activeRichBlockId)) $('#richtext-bar').classList.add('hidden');
      renderWorkspace(); persistState();
    };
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
      if (handMode) {
        if (e.target.closest('[data-act="collapse"]')) return;
        stopCameraAnim(); closeAllPopovers();
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { vp.setPointerCapture(e.pointerId); } catch {}
        const c = getActiveCanvas(); if (!c) return;
        if (pointers.size === 1) {
          panStart = { px: e.clientX, py: e.clientY, vx: c.viewport.x, vy: c.viewport.y };
        } else if (pointers.size === 2) {
          const pts = Array.from(pointers.values()), dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          const midX = (pts[0].x + pts[1].x) / 2, midY = (pts[0].y + pts[1].y) / 2, rect = vp.getBoundingClientRect();
          pinchStart = { startDist: Math.max(10, dist), startZoom: c.viewport.zoom, worldMidX: (midX - rect.left - c.viewport.x) / c.viewport.zoom, worldMidY: (midY - rect.top - c.viewport.y) / c.viewport.zoom };
          panStart = null;
        }
        return;
      }
      if (e.target.closest('.g-block, [data-conn-id], .conn-hit, .conn-vis, .conn-label-g')) return;
      stopCameraAnim(); closeAllPopovers(); $('#richtext-bar').classList.add('hidden');
      selectedBlockId = null; activeRichBlockId = null;
      if (!e.shiftKey) multiSelectedIds.clear();
      $$('.g-block.selected, .g-block.multi-selected').forEach((b) => b.classList.remove('selected', 'multi-selected'));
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
  function scheduleResizeResolution() {
    if (resizeObsRaf) cancelAnimationFrame(resizeObsRaf);
    resizeObsRaf = requestAnimationFrame(() => {
      resizeObsRaf = null;
      if (isResolvingLayout || !activeCanvasId) return;
      const c = getActiveCanvas();
      if (!c) { pendingResizedIds.clear(); return; }
      const ids = Array.from(pendingResizedIds);
      pendingResizedIds.clear();
      if (!ids.length) return;
      isResolvingLayout = true;
      try {
        let layoutChanged = false;
        const reflowedParents = new Set();
        ids.forEach((id) => {
          const dom = $(`.g-block[data-id="${id}"]`);
          const blk = c.blocks.find((x) => x.id === id);
          if (!dom || !blk || dom.classList.contains('is-dragging') || dom.classList.contains('resizing')) return;
          const prev = lastBlockDims.get(id);
          const curW = dom.offsetWidth, curH = dom.offsetHeight;
          lastBlockDims.set(id, { w: curW, h: curH });
          if (!prev) return;
          if (curW <= prev.w + 2 && curH <= prev.h + 2) return;
          if (blk.isGroup) {
            if (blk.groupLayout === 'column' || blk.groupLayout === 'grid') {
              if (ensureContainerHierarchyFree(c, blk, true)) layoutChanged = true;
            } else {
              clampBlockAutoBounds(c, blk, dom, prev.w, prev.h);
            }
          } else {
            clampBlockAutoBounds(c, blk, dom, prev.w, prev.h);
            layoutChanged = true;
            if (blk.parentGroupId) {
              const p = c.blocks.find((x) => x.id === blk.parentGroupId);
              if (p) {
                if (p.groupLayout === 'column' || p.groupLayout === 'grid') {
                  if (!reflowedParents.has(p.id)) {
                    reflowedParents.add(p.id);
                    if (applyContainerAutoLayout(c, p, true)) layoutChanged = true;
                  }
                  if (ensureContainerHierarchyFree(c, p, true)) layoutChanged = true;
                } else if (fitGroupBoundsToBlock(p, blk, c)) {
                  layoutChanged = true;
                }
              }
            }
          }
        });
        if (layoutChanged) {
          c.blocks.forEach((b) => {
            const d = $(`.g-block[data-id="${b.id}"]`);
            if (d) lastBlockDims.set(b.id, { w: d.offsetWidth, h: d.offsetHeight });
          });
          renderConnections();
          persistState();
        }
      } finally {
        isResolvingLayout = false;
      }
    });
  }

  function ensureBlockResizeObserver() {
    if (blockResizeObserver || typeof ResizeObserver !== 'function') return blockResizeObserver;
    blockResizeObserver = new ResizeObserver((entries) => {
      if (isResolvingLayout || !activeCanvasId) return;
      entries.forEach((entry) => {
        const id = entry.target?.dataset?.id;
        if (id) pendingResizedIds.add(id);
      });
      if (pendingResizedIds.size) scheduleResizeResolution();
    });
    return blockResizeObserver;
  }

  function renderWorkspace() {
    const c = getActiveCanvas(); if (!c) return;
    isResolvingLayout = true;
    try {
      applyViewportTransform();
      if (blockResizeObserver) blockResizeObserver.disconnect();
      lastBlockDims.clear();
      pendingResizedIds.clear();
      const layer = $('#blocks-layer'); layer.innerHTML = '';
      const visibleBlocks = c.blocks.filter((b) => !isBlockHiddenByCollapsedGroup(c, b));
      visibleBlocks.sort((a, b) => {
        const da = getGroupDepth(c, a), db = getGroupDepth(c, b);
        if (da !== db) return da - db;
        return getEffectiveZ(c, a) - getEffectiveZ(c, b);
      });
      visibleBlocks.forEach((b) => layer.appendChild(createBlockElement(b)));
      newlySpawnedBlockIds.clear();

      // Reflow untouched starter grid & auto-flow containers after DOM metrics are ready
      reflowUntouchedStarterBlocks(c);
      const autoContainers = visibleBlocks.filter((b) => b.isGroup && !b.collapsed && (b.groupLayout === 'column' || b.groupLayout === 'grid'));
      autoContainers.sort((a, b) => getGroupDepth(c, b) - getGroupDepth(c, a));
      autoContainers.forEach((grp) => applyContainerAutoLayout(c, grp, true));

      // Keep free containers enclosing their children visually even when width/height is 'auto'
      const freeContainers = visibleBlocks.filter((b) => b.isGroup && !b.collapsed && (b.groupLayout || 'free') === 'free');
      freeContainers.sort((a, b) => getGroupDepth(c, b) - getGroupDepth(c, a));
      freeContainers.forEach((grp) => {
        const dom = $(`.g-block[data-id="${grp.id}"]`);
        if (dom) applyBlockSizeStyles(c, grp, dom);
      });

      // Clamp auto-sized normal blocks to available stationary space without shifting neighbors
      visibleBlocks.forEach((b) => {
        if (b.isGroup) return;
        const dom = $(`.g-block[data-id="${b.id}"]`);
        if (dom) clampBlockAutoBounds(c, b, dom);
      });

      const obs = ensureBlockResizeObserver();
      visibleBlocks.forEach((b) => {
        const dom = $(`.g-block[data-id="${b.id}"]`);
        if (dom) {
          const wd = getBlockWorldDims(b);
          lastBlockDims.set(b.id, { w: wd.w, h: wd.h });
          if (obs) obs.observe(dom);
        }
      });

      if (!selectedBlockId || !c.blocks.some((x) => x.id === selectedBlockId)) $('#richtext-bar').classList.add('hidden');
      updateMultiSelectBar(); renderConnections();
    } finally {
      isResolvingLayout = false;
    }
  }

  function markBlockEdited(b, el) {
    b.edited = true; b.updatedAt = nowStr();
    if (el) { const ts = $('.g-block-timestamp', el); if (ts) ts.textContent = b.updatedAt; }
  }

  function toggleChecklistElement(li) {
    const walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const match = node.nodeValue.match(/^(\s*)([☐☑])(.*)$/);
      if (match) {
        const nextSym = match[2] === '☐' ? '☑' : '☐';
        node.nodeValue = match[1] + nextSym + match[3];
        return true;
      }
    }
    return false;
  }

  function updateBlockVisualStyles(b, el) {
    if (!b || !el) return;
    const safeBg = F().sanitizeColor(b.bgColor, '');
    const safeText = F().sanitizeColor(b.textColor, '');
    const safeBorder = F().sanitizeColor(b.borderColor, '');
    const safeHighlight = F().sanitizeColor(b.highlightColor, '');

    if (safeBg) {
      if (b.isGroup && /^#[0-9a-f]{6}$/i.test(safeBg)) {
        const hex = safeBg.slice(1);
        const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), bl = parseInt(hex.slice(4, 6), 16);
        el.style.background = `rgba(${r}, ${g}, ${bl}, 0.80)`;
      } else {
        el.style.background = safeBg;
      }
    } else {
      el.style.background = '';
    }
    el.style.color = safeText;
    const hdrEl = $('.g-block-header', el);
    if (hdrEl) hdrEl.style.color = safeText;
    const tsEl = $('.g-block-timestamp', el);
    if (tsEl) tsEl.style.color = safeText;

    if (b.isGroup) {
      const hlCol = safeHighlight || safeBorder;
      if (hlCol && /^#[0-9a-f]{6}$/i.test(hlCol)) {
        const hex = hlCol.slice(1);
        const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), bl = parseInt(hex.slice(4, 6), 16);
        el.style.setProperty('--grp-r', String(r));
        el.style.setProperty('--grp-g', String(g));
        el.style.setProperty('--grp-b', String(bl));
        const lum = (0.299 * r + 0.587 * g + 0.114 * bl) / 255;
        el.style.setProperty('--grp-on-accent', lum > 0.65 ? '#111827' : '#ffffff');
      } else {
        el.style.removeProperty('--grp-r');
        el.style.removeProperty('--grp-g');
        el.style.removeProperty('--grp-b');
        el.style.removeProperty('--grp-on-accent');
      }
    } else {
      el.style.setProperty('--b-width', (b.borderWidth ?? 2) + 'px');
      if (safeBorder) el.style.setProperty('--b-color', safeBorder);
      else el.style.removeProperty('--b-color');
    }
  }

  function createBlockElement(b) {
    const c = getActiveCanvas(), el = document.createElement('div');
    const isFixedH = b.height !== 'auto' && !b.collapsed;
    const directChildren = b.isGroup && c ? getDirectGroupChildren(c, b.id) : [];
    const groupDepth = c ? getGroupDepth(c, b) : 0;
    const effectiveZ = getEffectiveZ(c, b);
    el.className = 'g-block' + (b.isGroup ? ' is-group' : '') + (b.isGroup && groupDepth > 0 ? ' is-nested-group' : '') + (b.parentGroupId ? ' is-grouped-child' : '') + (isFixedH ? ' fixed-h' : '') + (b.id === selectedBlockId ? ' selected' : '') + (multiSelectedIds.has(b.id) ? ' multi-selected' : '') + (b.locked ? ' locked' : '') + (b.collapsed ? ' collapsed' : '') + (newlySpawnedBlockIds.has(b.id) ? ' block-appear' : '');
    el.dataset.id = b.id; el.style.left = b.x + 'px'; el.style.top = b.y + 'px';
    if (b.isGroup && groupDepth > 0) el.dataset.groupDepth = String(Math.min(groupDepth, 3));
    el.style.zIndex = effectiveZ;
    el.style.width = b.width === 'auto' ? 'max-content' : b.width + 'px';
    el.style.height = b.collapsed ? 'auto' : (b.height === 'auto' ? 'auto' : b.height + 'px');
    el.style.maxWidth = b.width === 'auto' ? '560px' : 'none';
    if (!b.collapsed && b.height === 'auto' && Number(b.minAutoHeight) > 90) {
      el.style.minHeight = Math.round(Number(b.minAutoHeight)) + 'px';
    }

    const ceAttr = handMode ? 'false' : 'true';
    const groupHeaderControls = b.isGroup
      ? `<span class="g-group-badge" title="${t('groupCountLabel')}">${ICON_SVG.group} ${directChildren.length}</span><button class="g-header-btn" data-act="ungroup" title="${t('ungroupBlock')}">${ICON_SVG.ungroup}</button>`
      : '';
    el.innerHTML = `
      <div class="g-block-header">
        <div class="g-drag-handle" title="Move">${ICON_SVG.drag}</div>
        <button class="g-lock-btn ${b.locked ? 'is-locked' : ''}" data-act="lock" title="${b.locked ? t('unlockBlock') : t('lockBlock')}">${b.locked ? ICON_SVG.lock : ICON_SVG.unlock}</button>
        <button class="g-header-btn" data-act="collapse" title="${t('collapseBlock')}">${b.collapsed ? ICON_SVG.chevRight : ICON_SVG.chevDown}</button>
        <div class="g-block-title" contenteditable="${ceAttr}"></div>
        <div class="g-header-actions">${groupHeaderControls}<button class="g-header-btn" data-act="settings" title="${t('blockSettings')}">${ICON_SVG.dots}</button></div>
      </div>
      <div class="g-block-body"><div class="g-rich-content" contenteditable="${ceAttr}"></div></div>
      <div class="g-block-timestamp">${escHtml(b.updatedAt || '')}</div>
      ${['n','s','w','e','nw','ne','sw','se'].map((d) => `<div class="resize-handle rh-${d}" data-dir="${d}"><span class="rh-dot"></span></div>`).join('')}
      ${['top','right','bottom','left'].map((s) => `<div class="conn-anchor ${s}" data-side="${s}">+</div>`).join('')}
    `;
    updateBlockVisualStyles(b, el);

    const titleEl = $('.g-block-title', el); titleEl.textContent = b.title || '';
    const richEl = $('.g-rich-content', el); richEl.innerHTML = F().sanitizeHtml(b.html || '');
    const bodyEl = $('.g-block-body', el);

    (b.images || []).forEach((imgObj) => bodyEl.appendChild(createImageElement(b, imgObj, el)));
    (b.tables || []).forEach((tbl) => bodyEl.appendChild(createTableElement(b, tbl, el)));
    (b.audios || []).forEach((aud) => bodyEl.appendChild(F().createAudioElement(b, aud, el, (blk, dom) => { pushUndo(); markBlockEdited(blk, dom); renderWorkspace(); persistState(); })));
    (b.sketches || []).forEach((sk) => bodyEl.appendChild(F().createSketchElement(b, sk, el, t, (blk, dom) => { pushUndoDebounced(); markBlockEdited(blk, dom); persistState(); }, (blk, dom) => { pushUndo(); markBlockEdited(blk, dom); renderWorkspace(); persistState(); })));

    if (b.isGroup && directChildren.length === 0) {
      const hint = document.createElement('div');
      hint.className = 'g-group-drop-hint';
      hint.textContent = t('groupDropHint');
      bodyEl.appendChild(hint);
    }

    const backlinks = c ? F().getBacklinksForBlock(c, b.id) : [];
    if (backlinks.length) {
      const blBox = document.createElement('div'); blBox.className = 'g-backlinks-box';
      blBox.innerHTML = `<span>${t('backlinksLabel')}</span>` + backlinks.map((bl) => `<button class="g-backlink-chip" data-bl="${bl.id}">↩ ${escHtml(bl.title)}</button>`).join('');
      $$('.g-backlink-chip', blBox).forEach((ch) => { ch.onclick = (e) => { e.stopPropagation(); focusCameraOnBlock(ch.dataset.bl); }; });
      bodyEl.appendChild(blBox);
    }

    el.addEventListener('pointerdown', (e) => {
      if (handMode) return;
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
      bringBlockToFrontInPlace(c, b);
    });

    $('[data-act="lock"]', el).onclick = (e) => {
      e.stopPropagation(); if (handMode) return;
      pushUndo(); b.locked = !b.locked;
      el.classList.toggle('locked', b.locked); e.currentTarget.classList.toggle('is-locked', b.locked);
      e.currentTarget.innerHTML = b.locked ? ICON_SVG.lock : ICON_SVG.unlock; persistState();
    };
    $('[data-act="collapse"]', el).onclick = (e) => {
      e.stopPropagation(); if (!b.collapsed) b._lastExpandedH = getExactBlockDimensions(getActiveCanvas(), b, el).h;
      b.collapsed = !b.collapsed;
      if (!b.collapsed) {
        renderWorkspace();
        const curC = getActiveCanvas();
        if (curC) {
          const curDom = $(`.g-block[data-id="${b.id}"]`);
          if (b.isGroup) {
            if (b.groupLayout === 'column' || b.groupLayout === 'grid') ensureContainerHierarchyFree(curC, b, true);
            else if (curDom) {
              const curW = Math.max(160, curDom.offsetWidth || 160);
              const bounds = getStationaryMaxDims(curC, b, curW, 90);
              if (bounds.rawMaxH < 90) ensureContainerHierarchyFree(curC, b, true);
              else applyBlockSizeStyles(curC, b, curDom);
            }
          } else {
            if (curDom) {
              const curW = Math.max(160, curDom.offsetWidth || 160);
              const bounds = getStationaryMaxDims(curC, b, curW, 90);
              if (bounds.rawMaxH < 90) {
                const d = getBlockWorldDims(b);
                const safePos = projectOutOfObstacles(curC, b.x, b.y, d.w, d.h, b.parentGroupId || null, new Set([b.id]), MIN_BLOCK_GAP, b.x, b.y);
                shiftBlockTree(curC, b, safePos.x - b.x, safePos.y - b.y, true);
              } else {
                if (b.height !== 'auto' && Number(b.height) > bounds.rawMaxH) {
                  b.height = Math.max(90, bounds.rawMaxH);
                }
                applyBlockSizeStyles(curC, b, curDom);
              }
            }
            if (b.parentGroupId) {
              const p = curC.blocks.find((x) => x.id === b.parentGroupId);
              if (p) {
                if (p.groupLayout === 'column' || p.groupLayout === 'grid') {
                  applyContainerAutoLayout(curC, p, true);
                  ensureContainerHierarchyFree(curC, p, true);
                } else {
                  fitGroupBoundsToBlock(p, b, curC);
                }
              }
            }
          }
          renderConnections();
        }
      } else {
        renderWorkspace();
      }
      persistState();
    };
    const ungroupBtn = $('[data-act="ungroup"]', el);
    if (ungroupBtn) ungroupBtn.onclick = (e) => { e.stopPropagation(); if (handMode) return; ungroupBlockById(b.id); };

    titleEl.addEventListener('keydown', (e) => { if (handMode) { e.preventDefault(); return; } if (e.key === 'Enter') { e.preventDefault(); richEl.focus({ preventScroll: true }); } });
    titleEl.addEventListener('input', () => { if (handMode) return; pushUndoDebounced(); b.title = titleEl.textContent; markBlockEdited(b, el); persistState(); });
    richEl.addEventListener('focus', () => { if (handMode) { richEl.blur(); return; } activeRichBlockId = b.id; $('#richtext-bar').classList.remove('hidden'); });
    richEl.addEventListener('input', () => { if (handMode) return; pushUndoDebounced(); F().handleMarkdownShortcut(richEl); b.html = richEl.innerHTML; markBlockEdited(b, el); persistState(); });
    richEl.addEventListener('click', (e) => {
      if (handMode) return;
      const link = e.target.closest('a.block-link');
      if (link && link.dataset.targetBlock) { e.preventDefault(); focusCameraOnBlock(link.dataset.targetBlock); return; }
      const li = e.target.closest('li');
      const curZoom = c?.viewport?.zoom || 1;
      if (li && (e.clientX - li.getBoundingClientRect().left) / curZoom < 28 && /^\s*[☐☑]/.test(li.textContent || '')) {
        pushUndo();
        if (toggleChecklistElement(li)) {
          b.html = richEl.innerHTML; markBlockEdited(b, el); persistState();
        }
      }
    });

    $('[data-act="settings"]', el).onclick = (e) => { e.stopPropagation(); if (handMode) return; openBlockSettingsPopover(b, e.currentTarget); };
    setupBlockDrag(b, el); setupBlockResize(b, el);
    $$('.conn-anchor', el).forEach((anc) => { anc.onclick = (e) => { e.stopPropagation(); if (handMode) return; handleAnchorClick(b.id, anc.dataset.side, anc); }; });
    return el;
  }

  function setupBlockDrag(b, el) {
    const handle = $('.g-drag-handle', el);
    handle.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); if (handMode || b.locked) return;
      if (!e.shiftKey && multiSelectedIds.size && !multiSelectedIds.has(b.id)) {
        multiSelectedIds.clear();
        $$('.g-block.multi-selected').forEach((x) => x.classList.remove('multi-selected'));
        updateMultiSelectBar();
      }
      pushUndo(); try { handle.setPointerCapture(e.pointerId); } catch {}
      const c = getActiveCanvas(), guidesLayer = $('#smart-guides-layer'), start = { px: e.clientX, py: e.clientY, bx: b.x, by: b.y };
      const group = new Map();
      const addWithDescendants = (rootBlk) => {
        if (rootBlk.id !== b.id && !rootBlk.locked && !group.has(rootBlk.id)) {
          group.set(rootBlk.id, { blk: rootBlk, dom: $(`.g-block[data-id="${rootBlk.id}"]`), sx: rootBlk.x, sy: rootBlk.y });
        }
        if (rootBlk.isGroup) {
          getGroupDescendants(c, rootBlk.id).forEach((dId) => {
            const db = c.blocks.find((x) => x.id === dId);
            if (db && db.id !== b.id && !group.has(db.id)) {
              group.set(db.id, { blk: db, dom: $(`.g-block[data-id="${db.id}"]`), sx: db.x, sy: db.y });
            }
          });
        }
      };

      if (multiSelectedIds.has(b.id) && multiSelectedIds.size > 1) {
        c.blocks.forEach((o) => { if (multiSelectedIds.has(o.id)) addWithDescendants(o); });
      } else if (b.isGroup) {
        addWithDescendants(b);
      }

      const excludeIds = new Set([b.id, ...group.keys()]);
      const canDropIntoGroups = !(multiSelectedIds.has(b.id) && multiSelectedIds.size > 1);
      const dragTargets = [{ blk: b, dom: el }, ...Array.from(group.values()).filter((g) => g.dom)];
      dragTargets.forEach((item) => {
        item.dom.classList.add('is-dragging');
        item.dom.style.zIndex = 9000 + getGroupDepth(c, item.blk) * 4;
      });
      const isMultiDrag = multiSelectedIds.has(b.id) && multiSelectedIds.size > 1;
      const bDims = getBlockWorldDims(b);
      const bw = bDims.w, bh = bDims.h;
      let lastValid = { bx: Math.round(b.x), by: Math.round(b.y) };
      let currentHoverGroup = null;
      const clearGroupHighlights = () => {
        $$('.g-block.drop-target-hover, .g-block.drop-leaving, .g-block.overlap-warning').forEach((n) => n.classList.remove('drop-target-hover', 'drop-leaving', 'overlap-warning'));
      };

      const onMove = (ev) => {
        b._userMoved = true;
        const rawX = Math.round(start.bx + (ev.clientX - start.px) / c.viewport.zoom);
        const rawY = Math.round(start.by + (ev.clientY - start.py) / c.viewport.zoom);
        const ptrWorld = screenToWorld(ev.clientX, ev.clientY);

        clearGroupHighlights();
        currentHoverGroup = null;
        if (canDropIntoGroups) {
          const rawCx = rawX + bw / 2, rawCy = rawY + bh / 2;
          currentHoverGroup = findDropTargetGroup(c, { ...b, x: rawX, y: rawY }, rawCx, rawCy, excludeIds, ptrWorld);
          if (currentHoverGroup) {
            const gDom = $(`.g-block[data-id="${currentHoverGroup.id}"]`);
            if (gDom) gDom.classList.add('drop-target-hover');
          }
          if (b.parentGroupId && (!currentHoverGroup || currentHoverGroup.id !== b.parentGroupId)) {
            const oldDom = $(`.g-block[data-id="${b.parentGroupId}"]`);
            if (oldDom) oldDom.classList.add('drop-leaving');
          }
        }

        if (isMultiDrag) {
          const checkMultiFree = (tx, ty) => {
            const candDx = tx - start.bx, candDy = ty - start.by;
            const rootObs = getSameScopeObstacles(c, b.parentGroupId || null, excludeIds);
            if (rootObs.some((o) => rectsOverlap(tx, ty, bw, bh, o.x, o.y, o.w, o.h, MIN_BLOCK_GAP))) return false;
            for (const g of group.values()) {
              const gd = getBlockWorldDims(g.blk);
              const gx = g.sx + candDx, gy = g.sy + candDy;
              const obs = getSameScopeObstacles(c, g.blk.parentGroupId || null, excludeIds);
              if (obs.some((o) => rectsOverlap(gx, gy, gd.w, gd.h, o.x, o.y, o.w, o.h, MIN_BLOCK_GAP))) return false;
            }
            return true;
          };
          b.x = rawX; b.y = rawY;
          F().computeSmartGuides(b, el, c.blocks, guidesLayer, excludeIds);
          const tx = Math.round(b.x), ty = Math.round(b.y);
          if (checkMultiFree(tx, ty)) {
            b.x = tx; b.y = ty;
          } else {
            const slideAxis = (fromVal, toVal, fn) => {
              let lo = 0, hi = Math.abs(toVal - fromVal), best = fromVal;
              const dir = toVal >= fromVal ? 1 : -1;
              while (lo <= hi) {
                const mid = (lo + hi) >> 1;
                const val = fromVal + dir * mid;
                if (fn(val)) { best = val; lo = mid + 1; }
                else { hi = mid - 1; }
              }
              return best;
            };
            const sx1 = slideAxis(lastValid.bx, tx, (vx) => checkMultiFree(vx, lastValid.by));
            const sy1 = slideAxis(lastValid.by, ty, (vy) => checkMultiFree(sx1, vy));
            const sy2 = slideAxis(lastValid.by, ty, (vy) => checkMultiFree(lastValid.bx, vy));
            const sx2 = slideAxis(lastValid.bx, tx, (vx) => checkMultiFree(vx, sy2));
            const d1 = Math.hypot(sx1 - tx, sy1 - ty), d2 = Math.hypot(sx2 - tx, sy2 - ty);
            if (d1 <= d2 && checkMultiFree(sx1, sy1)) { b.x = sx1; b.y = sy1; }
            else if (checkMultiFree(sx2, sy2)) { b.x = sx2; b.y = sy2; }
            else { b.x = lastValid.bx; b.y = lastValid.by; }
          }
        } else {
          // Build obstacle list: open non-collapsed containers are soft drop targets so dragging into them is continuous and smooth
          let dragObstacles = [];
          if (currentHoverGroup) {
            const hoverExcl = new Set([...excludeIds, currentHoverGroup.id, ...getGroupDescendants(c, currentHoverGroup.id)]);
            dragObstacles = getSameScopeObstacles(c, currentHoverGroup.parentGroupId || null, hoverExcl, { ignoreOpenContainers: true });
            if ((currentHoverGroup.groupLayout || 'free') === 'free') {
              const innerObs = getSameScopeObstacles(c, currentHoverGroup.id, excludeIds, { ignoreOpenContainers: true });
              dragObstacles = dragObstacles.concat(innerObs);
            }
          } else {
            const dragScope = b.parentGroupId && canDropIntoGroups ? null : (b.parentGroupId || null);
            dragObstacles = getSameScopeObstacles(c, dragScope, excludeIds, { ignoreOpenContainers: canDropIntoGroups });
          }

          let slid = smoothSlideDragPosition(lastValid.bx, lastValid.by, rawX, rawY, bw, bh, dragObstacles, MIN_BLOCK_GAP);
          if (!slid.free) {
            const proj = projectOutOfObstacleList(dragObstacles, rawX, rawY, bw, bh, MIN_BLOCK_GAP, lastValid.bx, lastValid.by);
            if (proj) slid = { x: proj.x, y: proj.y, free: true };
          }

          b.x = slid.x; b.y = slid.y;
          F().computeSmartGuides(b, el, c.blocks, guidesLayer, excludeIds);
          const snapX = Math.round(b.x), snapY = Math.round(b.y);
          const isObsFree = (cx, cy) => !dragObstacles.some((o) => rectsOverlap(cx, cy, bw, bh, o.x, o.y, o.w, o.h, MIN_BLOCK_GAP));
          let finalX = slid.x, finalY = slid.y;
          if (snapX !== slid.x && isObsFree(snapX, slid.y)) finalX = snapX;
          if (snapY !== slid.y && isObsFree(finalX, snapY)) finalY = snapY;
          if (!isObsFree(finalX, finalY)) {
            finalX = slid.x; finalY = slid.y;
          }
          if (finalX === slid.x && finalY === slid.y && (snapX !== slid.x || snapY !== slid.y)) {
            F().clearSmartGuides(guidesLayer);
          }
          b.x = finalX; b.y = finalY;
        }

        lastValid = { bx: b.x, by: b.y };
        el.style.left = b.x + 'px'; el.style.top = b.y + 'px';
        const dx = b.x - start.bx, dy = b.y - start.by;
        group.forEach((g) => { g.blk._userMoved = true; g.blk.x = g.sx + dx; g.blk.y = g.sy + dy; if (g.dom) { g.dom.style.left = g.blk.x + 'px'; g.dom.style.top = g.blk.y + 'px'; } });
        scheduleRenderConnections();
      };

      const onUp = (ev) => {
        F().clearSmartGuides(guidesLayer);
        clearGroupHighlights();
        dragTargets.forEach((item) => {
          item.dom.classList.remove('is-dragging');
          item.dom.style.zIndex = getEffectiveZ(c, item.blk);
        });
        handle.removeEventListener('pointermove', onMove); handle.removeEventListener('pointerup', onUp); handle.removeEventListener('pointercancel', onUp);
        let membershipChanged = false;
        const oldParentId = b.parentGroupId || null;
        let targetGrp = null;
        if (canDropIntoGroups && ev.type !== 'pointercancel') {
          const cx = b.x + bw / 2, cy = b.y + bh / 2;
          const ptrWorld = screenToWorld(ev.clientX, ev.clientY);
          targetGrp = findDropTargetGroup(c, b, cx, cy, excludeIds, ptrWorld);
          const nextParentId = targetGrp ? targetGrp.id : null;
          if (nextParentId !== oldParentId) {
            b.parentGroupId = nextParentId;
            membershipChanged = true;
          }
        }
        if (oldParentId && (!targetGrp || targetGrp.id !== oldParentId)) {
          const oldGrp = c.blocks.find((x) => x.id === oldParentId);
          if (oldGrp && (oldGrp.groupLayout === 'column' || oldGrp.groupLayout === 'grid')) {
            if (applyContainerAutoLayout(c, oldGrp, true)) membershipChanged = true;
          }
        }
        if (targetGrp) {
          if (targetGrp.groupLayout === 'column' || targetGrp.groupLayout === 'grid') {
            if (applyContainerAutoLayout(c, targetGrp, true)) membershipChanged = true;
            if (ensureContainerHierarchyFree(c, targetGrp, true)) membershipChanged = true;
          } else {
            // Ensure minimum magnetic gap among children inside free container without jumps
            const childOverlaps = findOverlappingSiblings(c, b, bw, bh, targetGrp.id, excludeIds, MIN_BLOCK_GAP);
            if (childOverlaps.length) {
              const freeInGrp = projectOutOfObstacles(c, b.x, b.y, bw, bh, targetGrp.id, excludeIds, MIN_BLOCK_GAP, b.x, b.y);
              shiftBlockTree(c, b, freeInGrp.x - b.x, freeInGrp.y - b.y, true);
              membershipChanged = true;
            }
            if (fitGroupBoundsToBlock(targetGrp, b, c)) membershipChanged = true;
            if (ensureContainerHierarchyFree(c, targetGrp, true)) membershipChanged = true;
          }
        } else if (!isMultiDrag) {
          const finalScope = b.parentGroupId || null;
          if (findOverlappingSiblings(c, b, bw, bh, finalScope, excludeIds, MIN_BLOCK_GAP).length) {
            const safePos = projectOutOfObstacles(c, b.x, b.y, bw, bh, finalScope, excludeIds, MIN_BLOCK_GAP, b.x, b.y);
            shiftBlockTree(c, b, safePos.x - b.x, safePos.y - b.y, true);
          }
          if (b.isGroup && ensureContainerHierarchyFree(c, b, true)) membershipChanged = true;
        }
        if (membershipChanged) { markBlockEdited(b, el); renderWorkspace(); }
        else { applyBlockSizeStyles(c, b, el); const d = getBlockWorldDims(b); lastBlockDims.set(b.id, { w: d.w, h: d.h }); renderConnections(); }
        persistState();
      };
      handle.addEventListener('pointermove', onMove); handle.addEventListener('pointerup', onUp); handle.addEventListener('pointercancel', onUp);
    });
  }

  function setupBlockResize(b, el) {
    $$('.resize-handle', el).forEach((rh) => {
      rh.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); if (handMode || b.locked) return;
        const rawDir = rh.dataset.dir;
        const allowW = rawDir.includes('e') || rawDir.includes('w');
        const allowH = !b.collapsed && (rawDir.includes('n') || rawDir.includes('s'));
        if (!allowW && !allowH) return;
        const dir = (allowH ? (rawDir.includes('n') ? 'n' : rawDir.includes('s') ? 's' : '') : '') + (allowW ? (rawDir.includes('e') ? 'e' : rawDir.includes('w') ? 'w' : '') : '');
        pushUndo(); try { rh.setPointerCapture(e.pointerId); } catch {}
        const c = getActiveCanvas();
        const startDims = getBlockWorldDims(b);
        const startW = startDims.w, startH = startDims.h;
        const start = { px: e.clientX, py: e.clientY, x: b.x, y: b.y, w: startW, h: startH };
        const excl = new Set([b.id, ...(b.isGroup ? Array.from(getGroupDescendants(c, b.id)) : [])]);
        let childBounds = null;
        if (b.isGroup && !b.collapsed) {
          const visChildren = getDirectGroupChildren(c, b.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch));
          if (visChildren.length) {
            let minCX = Infinity, minCY = Infinity, maxCX = -Infinity, maxCY = -Infinity;
            visChildren.forEach((ch) => {
              const cd = getBlockWorldDims(ch);
              minCX = Math.min(minCX, ch.x); minCY = Math.min(minCY, ch.y);
              maxCX = Math.max(maxCX, ch.x + cd.w); maxCY = Math.max(maxCY, ch.y + cd.h);
            });
            childBounds = { minLeft: minCX - 16, minTop: minCY - 50, minRight: maxCX + 16, minBottom: maxCY + 34 };
          }
        }
        el.classList.add('resizing');
        if (allowW) el.style.maxWidth = 'none';
        const guide = document.createElement('div'); guide.className = 'resize-guide-box'; $('#blocks-layer').appendChild(guide);
        const badge = document.createElement('div'); badge.className = 'resize-dim-badge'; document.body.appendChild(badge);
        const syncGuide = (x, y, w, h, cx, cy) => {
          guide.style.cssText = `left:${x - 4}px;top:${y - 4}px;width:${w + 8}px;height:${h + 8}px;`;
          badge.textContent = `${Math.round(w)} × ${Math.round(h)} px`;
          badge.style.left = Math.min(window.innerWidth - 120, cx + 14) + 'px'; badge.style.top = Math.max(58, cy - 34) + 'px';
        };
        syncGuide(b.x, b.y, startW, startH, e.clientX, e.clientY);
        const onMove = (ev) => {
          b._userMoved = true;
          const dx = (ev.clientX - start.px) / c.viewport.zoom, dy = (ev.clientY - start.py) / c.viewport.zoom;
          let nx = start.x, ny = start.y;
          const curDims = getBlockWorldDims(b);
          let nw = b.width === 'auto' ? curDims.w : Number(b.width) || start.w;
          let nh = b.height === 'auto' ? curDims.h : Number(b.height) || start.h;
          if (dir.includes('e')) {
            nw = Math.max(160, Math.round(start.w + dx));
            if (childBounds) nw = Math.max(nw, Math.round(childBounds.minRight - start.x));
          }
          if (dir.includes('w')) {
            const rightEdge = start.x + start.w;
            nx = Math.min(rightEdge - 160, Math.round(start.x + dx));
            if (childBounds) nx = Math.min(nx, Math.round(childBounds.minLeft));
            nw = rightEdge - nx;
          }
          if (dir.includes('s')) {
            nh = Math.max(90, Math.round(start.h + dy));
            if (childBounds) nh = Math.max(nh, Math.round(childBounds.minBottom - start.y));
          }
          if (dir.includes('n')) {
            const bottomEdge = start.y + start.h;
            ny = Math.min(bottomEdge - 90, Math.round(start.y + dy));
            if (childBounds) ny = Math.min(ny, Math.round(childBounds.minTop));
            nh = bottomEdge - ny;
          }

          const clamped = clampResizeToObstacles(c, b, nx, ny, nw, nh, dir, excl, MIN_BLOCK_GAP);
          if (allowW) {
            b.x = clamped.x; b.width = clamped.w; b.manualWidth = true; delete b.minAutoWidth;
            el.style.left = b.x + 'px'; el.style.width = b.width + 'px'; el.style.minWidth = '';
          }
          if (allowH) {
            b.y = clamped.y; b.height = clamped.h; b.manualHeight = true; delete b.minAutoHeight;
            el.style.top = b.y + 'px'; el.style.height = b.height + 'px'; el.style.minHeight = ''; el.classList.add('fixed-h');
            el.style.maxHeight = ''; el.classList.remove('clamped-h');
          } else if (allowW && b.height === 'auto' && !b.collapsed) {
            clampBlockAutoBounds(c, b, el, clamped.w, curDims.h);
          }
          const newDims = getBlockWorldDims(b);
          syncGuide(b.x, b.y, newDims.w, newDims.h, ev.clientX, ev.clientY); scheduleRenderConnections();
        };
        const cleanup = () => {
          el.classList.remove('resizing'); guide.remove(); badge.remove();
          rh.removeEventListener('pointermove', onMove); rh.removeEventListener('pointerup', cleanup); rh.removeEventListener('pointercancel', cleanup);
          let needRerender = false;
          if (allowW && !allowH && b.height === 'auto' && !b.collapsed) {
            clampBlockAutoBounds(c, b, el);
          }
          if (b.isGroup && (b.groupLayout === 'column' || b.groupLayout === 'grid')) {
            if (applyContainerAutoLayout(c, b, true)) needRerender = true;
            if (ensureContainerHierarchyFree(c, b, true)) needRerender = true;
          }
          if (b.parentGroupId) {
            const p = c.blocks.find((x) => x.id === b.parentGroupId);
            if (p) {
              if (p.groupLayout === 'column' || p.groupLayout === 'grid') {
                if (applyContainerAutoLayout(c, p, true)) needRerender = true;
                if (ensureContainerHierarchyFree(c, p, true)) needRerender = true;
              } else if (fitGroupBoundsToBlock(p, b, c)) {
                needRerender = true;
              }
            }
          }
          if (needRerender) renderWorkspace();
          else { const d = getBlockWorldDims(b); lastBlockDims.set(b.id, { w: d.w, h: d.h }); renderConnections(); }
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
    const safeCol = F().sanitizeColor(imgObj.borderColor, '#4f46e5');
    const safeFit = (imgObj.fit === 'cover' || imgObj.fit === 'fill') ? imgObj.fit : 'contain';
    wrap.style.width = `${Number(imgObj.width) || 240}px`;
    wrap.style.height = imgObj.height ? `${Number(imgObj.height)}px` : 'auto';
    wrap.style.borderRadius = `${Number(imgObj.radius) || 0}px`;
    wrap.style.overflow = 'hidden';
    wrap.style.border = `${Number(imgObj.borderWidth) || 0}px solid ${safeCol}`;
    const safeSrc = F().isSafeImageSrc(imgObj.src) ? imgObj.src : '';
    const imgEl = document.createElement('img');
    if (safeSrc) imgEl.src = safeSrc;
    imgEl.style.objectFit = safeFit;
    imgEl.alt = '';
    wrap.appendChild(imgEl);
    wrap.onclick = (e) => { e.stopPropagation(); if (handMode) return; openImageSettingsPopover(b, imgObj, wrap, blockEl); };
    return wrap;
  }

  function openImageSettingsPopover(b, imgObj, wrap, blockEl) {
    if (handMode) return;
    closeAllPopovers(); const pop = $('#image-settings-popover'), r = wrap.getBoundingClientRect();
    const safeCol = F().sanitizeColor(imgObj.borderColor, '#4f46e5');
    pop.innerHTML = `<b>${t('imageSettings')}</b><div class="pop-row"><span>${t('widthLabel')}</span><input type="range" id="im-w" min="60" max="600" value="${imgObj.width||240}"></div><div class="pop-row"><span>${t('heightLabel')} (0=${t('free')})</span><input type="range" id="im-h" min="0" max="500" value="${imgObj.height||0}"></div><div class="pop-row"><span>${t('radius')}</span><input type="range" id="im-r" min="0" max="60" value="${imgObj.radius||0}"></div><div class="pop-row"><span>${t('border')}</span><input type="range" id="im-b" min="0" max="14" value="${imgObj.borderWidth||0}"></div><div class="pop-row"><span>${t('borderColor')}</span><label class="custom-color-chip"><span class="custom-color-chip-dot" id="im-bc-dot" style="background:${escHtml(safeCol)}"></span><span>${t('customColor')}</span><input type="color" id="im-bc" value="${escHtml(safeCol)}"></label></div><div class="pop-row"><span>${t('fit')}</span><select id="im-fit" class="rt-select"><option value="contain" ${imgObj.fit==='contain'?'selected':''}>${t('fitContain')}</option><option value="cover" ${imgObj.fit==='cover'?'selected':''}>${t('fitCover')}</option><option value="fill" ${imgObj.fit==='fill'?'selected':''}>${t('fitFill')}</option></select></div><button id="im-del" class="ui-btn small danger">${t('deleteImage')}</button>`;
    positionPopover(pop, r.right + 8, r.top);
    const sync = () => {
      pushUndoDebounced();
      imgObj.width = +$('#im-w', pop).value; imgObj.height = +$('#im-h', pop).value; imgObj.radius = +$('#im-r', pop).value;
      imgObj.borderWidth = +$('#im-b', pop).value; imgObj.borderColor = $('#im-bc', pop).value; imgObj.fit = $('#im-fit', pop).value;
      const dot = $('#im-bc-dot', pop); if (dot) dot.style.background = imgObj.borderColor;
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
    const table = document.createElement('table'); table.className = 'g-table';
    table.style.setProperty('--grid-color', F().sanitizeColor(tbl.gridColor, '#9ca3af'));
    tbl.rows.forEach((row, ri) => {
      const tr = document.createElement('tr');
      row.forEach((cellVal, ci) => {
        const cell = document.createElement(ri === 0 ? 'th' : 'td');
        if (!tbl.hasHtmlCells) cell.dataset.editableCell = '1';
        cell.contentEditable = !tbl.hasHtmlCells && !handMode;
        if (tbl.hasHtmlCells) cell.innerHTML = F().sanitizeHtml(String(cellVal ?? '')); else cell.innerText = cellVal;
        cell.oninput = () => { if (handMode) return; pushUndoDebounced(); tbl.rows[ri][ci] = cell.innerText; markBlockEdited(b, blockEl); persistState(); };
        if (!tbl.readOnlyHeader && !tbl.hasHtmlCells) cell.oncontextmenu = (e) => { e.preventDefault(); if (handMode) return; openTableSettingsPopover(b, tbl, table, cell); };
        tr.appendChild(cell);
      });
      table.appendChild(tr);
    });
    wrap.appendChild(table);
    if (!tbl.readOnlyHeader && !tbl.hasHtmlCells) {
      const bar = document.createElement('div'); bar.style.marginTop = '6px';
      bar.innerHTML = `<button class="ui-btn small" style="height:24px;font-size:11px">⚙ ${t('tableSettings')}</button>`;
      bar.firstChild.onclick = (e) => { if (handMode) return; openTableSettingsPopover(b, tbl, table, e.currentTarget); };
      wrap.appendChild(bar);
    }
    return wrap;
  }

  function openTableSettingsPopover(b, tbl, tableEl, anchorEl) {
    if (handMode) return;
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

  // === НАЛАШТУВАННЯ БЛОКА ===
  function openBlockSettingsPopover(b, anchorBtn) {
    if (handMode) return;
    closeAllPopovers(); const pop = $('#block-settings-popover'), r = anchorBtn.getBoundingClientRect();
    const blockEl = $(`.g-block[data-id="${b.id}"]`), c = getActiveCanvas();
    const makeSw = (prop, curVal = b[prop]) => `<button class="swatch ${!curVal?'active':''}" data-prop="${prop}" data-col="" title="${t('resetDefault')}">✕</button>` + RAINBOW_PALETTE.map((col) => `<button class="swatch ${curVal===col?'active':''}" data-prop="${prop}" data-col="${col}" style="background:${col}"></button>`).join('');
    const hasGroupChildren = b.isGroup && getDirectGroupChildren(c, b.id).length > 0;
    const gLayout = b.groupLayout || 'free';
    const borderOrHighlightHtml = b.isGroup
      ? `<div><small>${t('containerHighlight')}:</small><div class="palette-grid">${makeSw('highlightColor', b.highlightColor || b.borderColor || '')}</div></div>`
      : `<div class="pop-row"><span id="bs-bw-lbl">${t('borderWidth')} (${b.borderWidth??2}px)</span><input type="range" id="bs-bw" min="0" max="20" value="${b.borderWidth??2}"></div><div><small>${t('borderColor')}:</small><div class="palette-grid">${makeSw('borderColor')}</div></div>`;
    const initRealDims = getExactBlockDimensions(c, b, blockEl);
    const initWVal = Math.round(initRealDims.w);
    const initHVal = Math.round(initRealDims.h);
    pop.innerHTML = `<b>${t('blockSettings')}</b><div class="pop-row"><span>${t('widthPx')}</span><div style="display:flex;gap:4px"><input type="number" id="bs-wn" class="size-num-input" min="160" max="2400" placeholder="${t('autoPlaceholder')}" value="${initWVal}"><button id="bs-tw" class="ui-btn small${b.manualWidth?' active':''}">${b.manualWidth?t('freeBtn'):t('fixBtn')}</button></div></div><div class="pop-row"><span>${t('heightPx')}</span><div style="display:flex;gap:4px"><input type="number" id="bs-hn" class="size-num-input" min="90" max="2400" placeholder="${t('autoPlaceholder')}" value="${initHVal}"><button id="bs-th" class="ui-btn small${b.manualHeight?' active':''}">${b.manualHeight?t('freeBtn'):t('fixBtn')}</button></div></div>${borderOrHighlightHtml}<div><small>${t('blockBg')}:</small><div class="palette-grid">${makeSw('bgColor')}</div></div><div><small>${t('textColor')}:</small><div class="palette-grid">${makeSw('textColor')}</div></div>${b.isGroup?`<div class="pop-row"><span>${t('containerLayout')}</span><select id="bs-glayout" class="rt-select"><option value="free" ${gLayout==='free'?'selected':''}>${t('layoutFree')}</option><option value="column" ${gLayout==='column'?'selected':''}>${t('layoutColumn')}</option><option value="grid" ${gLayout==='grid'?'selected':''}>${t('layoutGrid')}</option></select></div><div class="pop-row">${hasGroupChildren?`<button id="bs-fit-group" class="ui-btn small">${t('fitGroup')}</button>`:''}<button id="bs-ungrp" class="ui-btn small">${t('ungroupBlock')}</button></div>`:''}<div class="pop-row"><button id="bs-dup" class="ui-btn small">${t('duplicate')}</button><button id="bs-tpl" class="ui-btn small">${t('saveAsTpl')}</button></div><button id="bs-del" class="ui-btn small danger">${t('delete')}</button>`;
    positionPopover(pop, r.right + 8, r.top);
    const isAutoLayoutGrp = b.isGroup && (gLayout === 'column' || gLayout === 'grid');
    const isFixedW = () => !!b.manualWidth;
    const isFixedH = () => !!b.manualHeight;
    const refreshPop = () => openBlockSettingsPopover(b, $(`.g-block[data-id="${b.id}"] [data-act="settings"]`));
    const wnInput = $('#bs-wn', pop), hnInput = $('#bs-hn', pop), twBtn = $('#bs-tw', pop), thBtn = $('#bs-th', pop);
    const syncDimUI = (force = false) => {
      const dom = $(`.g-block[data-id="${b.id}"]`);
      const realDims = getExactBlockDimensions(c, b, dom);
      if (force || document.activeElement !== wnInput) wnInput.value = String(Math.round(realDims.w));
      if (force || document.activeElement !== hnInput) hnInput.value = String(Math.round(realDims.h));
      twBtn.textContent = isFixedW() ? t('freeBtn') : t('fixBtn');
      thBtn.textContent = isFixedH() ? t('freeBtn') : t('fixBtn');
      twBtn.classList.toggle('active', isFixedW());
      thBtn.classList.toggle('active', isFixedH());
    };
    syncDimUI();
    let dirtyW = false, dirtyH = false;
    const getGroupMinBound = (axis) => {
      if (!b.isGroup || b.collapsed) return axis === 'w' ? 160 : 90;
      const visCh = getDirectGroupChildren(c, b.id).filter((ch) => !isBlockHiddenByCollapsedGroup(c, ch));
      if (!visCh.length) return axis === 'w' ? 160 : 90;
      if (axis === 'w') return Math.max(160, Math.ceil(Math.max(...visCh.map((ch) => ch.x + getBlockWorldDims(ch).w + 16)) - b.x));
      return Math.max(90, Math.ceil(Math.max(...visCh.map((ch) => ch.y + getBlockWorldDims(ch).h + 34)) - b.y));
    };
    const finalizeDimChange = (axis) => {
      let needWorkspaceRerender = false;
      const dom = $(`.g-block[data-id="${b.id}"]`);
      const prevDims = getBlockWorldDims(b);
      isResolvingLayout = true;
      try {
        const minW = getGroupMinBound('w');
        const minH = getGroupMinBound('h');
        const boundsW = getStationaryMaxDims(c, b, prevDims.w, prevDims.h);
        if (b.width !== 'auto') {
          b.width = Math.max(minW, Math.min(Math.round(Number(b.width) || minW), boundsW.maxW));
        }
        if (dom) applyBlockSizeStyles(c, b, dom);

        const curW = b.width === 'auto'
          ? (dom ? Math.max(160, Math.ceil(parseFloat(getComputedStyle(dom).width) || dom.offsetWidth || prevDims.w)) : prevDims.w)
          : Number(b.width);
        const boundsH = getStationaryMaxDims(c, b, curW, prevDims.h);
        if (b.height !== 'auto') {
          b.height = Math.max(minH, Math.min(Math.round(Number(b.height) || minH), boundsH.maxH));
          if (b.collapsed) b._lastExpandedH = b.height;
        }
        if (dom) applyBlockSizeStyles(c, b, dom);

        if (isAutoLayoutGrp) {
          applyContainerAutoLayout(c, b, false);
          ensureContainerHierarchyFree(c, b, false);
          needWorkspaceRerender = true;
        }
        if (b.parentGroupId) {
          const p = c.blocks.find((x) => x.id === b.parentGroupId);
          if (p) {
            if (p.groupLayout === 'column' || p.groupLayout === 'grid') {
              applyContainerAutoLayout(c, p, false);
              ensureContainerHierarchyFree(c, p, false);
              needWorkspaceRerender = true;
            } else {
              fitGroupBoundsToBlock(p, b, c);
            }
          }
        }
      } finally {
        isResolvingLayout = false;
      }
      if (needWorkspaceRerender) {
        renderWorkspace();
      } else {
        const curDom = $(`.g-block[data-id="${b.id}"]`);
        if (curDom) {
          isResolvingLayout = true;
          try {
            applyBlockSizeStyles(c, b, curDom);
            const d = getBlockWorldDims(b);
            lastBlockDims.set(b.id, { w: d.w, h: d.h });
          } finally {
            isResolvingLayout = false;
          }
        }
        renderConnections();
      }
      markBlockEdited(b, $(`.g-block[data-id="${b.id}"]`));
      syncDimUI(true);
      persistState();
    };
    const commitManualDim = (axis, rawStr) => {
      const trimmed = String(rawStr ?? '').trim();
      const dom = $(`.g-block[data-id="${b.id}"]`);
      pushUndo();
      if (!trimmed) {
        const curReal = getExactBlockDimensions(c, b, dom);
        if (axis === 'w') {
          b.width = curReal.w;
          b.manualWidth = false;
          if (b.isGroup) b.minAutoWidth = curReal.w;
        } else {
          b.height = 'auto';
          b.manualHeight = false;
          b.minAutoHeight = curReal.h;
          delete b._lastExpandedH;
        }
      } else {
        const parsed = parseInt(trimmed, 10);
        const minDim = getGroupMinBound(axis);
        const req = Number.isFinite(parsed) ? Math.min(2400, Math.max(minDim, parsed)) : minDim;
        if (axis === 'w') {
          b.width = req;
          b.manualWidth = true;
          delete b.minAutoWidth;
        } else {
          b.height = req;
          b.manualHeight = true;
          delete b.minAutoHeight;
          if (b.collapsed) b._lastExpandedH = req;
        }
      }
      finalizeDimChange(axis);
    };
    const previewManualDim = (axis, rawStr) => {
      const dom = $(`.g-block[data-id="${b.id}"]`);
      if (!dom) return;
      const trimmed = String(rawStr ?? '').trim();
      if (!trimmed) return;
      const v = parseInt(trimmed, 10);
      const minDim = getGroupMinBound(axis);
      const curDims = getBlockWorldDims(b);
      const bounds = getStationaryMaxDims(c, b, curDims.w, curDims.h);
      isResolvingLayout = true;
      try {
        if (!Number.isFinite(v) || v < minDim || v > 2400) return;
        if (axis === 'w') {
          const clampedW = Math.max(minDim, Math.min(v, bounds.maxW));
          dom.style.maxWidth = 'none';
          dom.style.minWidth = '';
          dom.style.width = clampedW + 'px';
          if (b.height === 'auto' && !b.collapsed) {
            clampBlockAutoBounds(c, b, dom, clampedW, curDims.h);
            if (document.activeElement !== hnInput) {
              hnInput.value = String(Math.round(getExactBlockDimensions(c, b, dom).h));
            }
          }
        } else if (!b.collapsed) {
          const clampedH = Math.max(minDim, Math.min(v, bounds.maxH));
          dom.style.minHeight = '';
          dom.style.maxHeight = '';
          dom.classList.remove('clamped-h');
          dom.style.height = clampedH + 'px';
          dom.classList.add('fixed-h');
        }
        scheduleRenderConnections();
      } finally {
        isResolvingLayout = false;
      }
    };

    pop._flushPendingDims = () => {
      if (dirtyW) { dirtyW = false; commitManualDim('w', wnInput.value); }
      if (dirtyH) { dirtyH = false; commitManualDim('h', hnInput.value); }
    };

    wnInput.oninput = (e) => { dirtyW = true; previewManualDim('w', e.target.value); };
    hnInput.oninput = (e) => { dirtyH = true; previewManualDim('h', e.target.value); };
    wnInput.onchange = (e) => { if (!dirtyW) return; dirtyW = false; commitManualDim('w', e.target.value); };
    hnInput.onchange = (e) => { if (!dirtyH) return; dirtyH = false; commitManualDim('h', e.target.value); };
    wnInput.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); dirtyW = false; commitManualDim('w', e.target.value); wnInput.blur(); } };
    hnInput.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); dirtyH = false; commitManualDim('h', e.target.value); hnInput.blur(); } };
    twBtn.onmousedown = (e) => e.preventDefault();
    thBtn.onmousedown = (e) => e.preventDefault();
    twBtn.onclick = () => {
      if (dirtyH) { dirtyH = false; commitManualDim('h', hnInput.value); }
      const dom = $(`.g-block[data-id="${b.id}"]`);
      if (!isFixedW()) {
        const typed = dirtyW ? wnInput.value.trim() : '';
        dirtyW = false;
        if (typed) { commitManualDim('w', typed); return; }
        pushUndo();
        b.width = getExactBlockDimensions(c, b, dom).w;
        b.manualWidth = true;
        delete b.minAutoWidth;
        finalizeDimChange('w');
      } else {
        dirtyW = false;
        pushUndo();
        const curW = getExactBlockDimensions(c, b, dom).w;
        b.width = curW;
        b.manualWidth = false;
        if (b.isGroup) b.minAutoWidth = curW;
        finalizeDimChange('w');
      }
    };
    thBtn.onclick = () => {
      if (dirtyW) { dirtyW = false; commitManualDim('w', wnInput.value); }
      const dom = $(`.g-block[data-id="${b.id}"]`);
      if (!isFixedH()) {
        const typed = dirtyH ? hnInput.value.trim() : '';
        dirtyH = false;
        if (typed) { commitManualDim('h', typed); return; }
        pushUndo();
        b.height = getExactBlockDimensions(c, b, dom).h;
        b.manualHeight = true;
        delete b.minAutoHeight;
        finalizeDimChange('h');
      } else {
        dirtyH = false;
        pushUndo();
        const curH = getExactBlockDimensions(c, b, dom).h;
        b.height = 'auto';
        b.manualHeight = false;
        b.minAutoHeight = curH;
        delete b._lastExpandedH;
        finalizeDimChange('h');
      }
    };
    const bwInput = $('#bs-bw', pop);
    if (bwInput) {
      bwInput.oninput = (e) => {
        pushUndoDebounced(); b.borderWidth = +e.target.value;
        $('#bs-bw-lbl', pop).textContent = `${t('borderWidth')} (${b.borderWidth}px)`;
        const curDom = $(`.g-block[data-id="${b.id}"]`) || blockEl;
        if (curDom) curDom.style.setProperty('--b-width', b.borderWidth + 'px');
        persistState();
      };
    }
    $$('.swatch', pop).forEach((sw) => {
      sw.onclick = () => {
        pushUndo();
        const prop = sw.dataset.prop;
        b[prop] = sw.dataset.col;
        if (prop === 'highlightColor') b.borderColor = '';
        const curDom = $(`.g-block[data-id="${b.id}"]`) || blockEl;
        updateBlockVisualStyles(b, curDom);
        const swatchGroup = sw.closest('.palette-grid');
        if (swatchGroup) {
          $$('.swatch', swatchGroup).forEach((btn) => btn.classList.toggle('active', btn === sw));
        }
        markBlockEdited(b, curDom);
        persistState();
      };
    });
    if ($('#bs-glayout', pop)) {
      $('#bs-glayout', pop).onchange = (e) => {
        pushUndo();
        b.groupLayout = e.target.value;
        if (b.groupLayout !== 'free') {
          applyContainerAutoLayout(c, b, false);
          ensureContainerHierarchyFree(c, b, false);
        }
        renderWorkspace();
        refreshPop();
        persistState();
      };
    }
    if ($('#bs-fit-group', pop)) $('#bs-fit-group', pop).onclick = () => fitGroupToContents(b.id);
    if ($('#bs-ungrp', pop)) $('#bs-ungrp', pop).onclick = () => ungroupBlockById(b.id);
    $('#bs-dup', pop).onclick = () => {
      pushUndo();
      const clones = cloneBlocksWithGroups(c, [b], 30);
      c.blocks.push(...clones);
      selectedBlockId = clones[0]?.id || b.id;
      closeAllPopovers(); renderWorkspace(); persistState();
    };
    $('#bs-tpl', pop).onclick = () => {
      state.customTemplates = state.customTemplates || [];
      state.customTemplates.push({
        id: uid(), title: b.title || 'Template', html: b.html,
        w: b.width === 'auto' ? undefined : b.width, h: b.height === 'auto' ? undefined : b.height,
        manualWidth: !!b.manualWidth, manualHeight: !!b.manualHeight,
        isSection: false, isGroup: !!(b.isGroup || b.isSection),
        tables: JSON.parse(JSON.stringify(b.tables || [])),
        images: JSON.parse(JSON.stringify(b.images || [])),
        sketches: JSON.parse(JSON.stringify(b.sketches || [])),
        bgColor: b.bgColor, textColor: b.textColor, borderColor: b.borderColor, borderWidth: b.borderWidth, highlightColor: b.highlightColor || ''
      });
      persistState(); showToast(t('tplSavedMsg'));
    };
    $('#bs-del', pop).onclick = () => {
      pushUndo();
      const delSet = new Set([b.id]);
      if (b.isGroup) getGroupDescendants(c, b.id).forEach((dId) => delSet.add(dId));
      c.blocks = c.blocks.filter((x) => !delSet.has(x.id));
      c.connections = c.connections.filter((cn) => !delSet.has(cn.from.blockId) && !delSet.has(cn.to.blockId));
      if (selectedBlockId && delSet.has(selectedBlockId)) selectedBlockId = null;
      if (activeRichBlockId && delSet.has(activeRichBlockId)) { activeRichBlockId = null; $('#richtext-bar').classList.add('hidden'); }
      closeAllPopovers(); renderWorkspace(); persistState();
    };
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

  function buildConnectionRectCache(c) {
    const cache = new Map();
    if (!c) return cache;
    (c.blocks || []).forEach((blk) => {
      if (isBlockHiddenByCollapsedGroup(c, blk)) return;
      const d = getBlockWorldDims(blk);
      cache.set(blk.id, { id: blk.id, x: blk.x, y: blk.y, w: d.w, h: d.h, blk });
    });
    return cache;
  }

  function getAnchorWorldPoint(blockId, side, rectCache = null) {
    const cached = rectCache && rectCache.get(blockId);
    let x, y, w, h;
    if (cached) {
      x = cached.x; y = cached.y; w = cached.w; h = cached.h;
    } else {
      const b = getActiveCanvas()?.blocks.find((x0) => x0.id === blockId), el = $(`.g-block[data-id="${blockId}"]`);
      if (!b || !el) return null;
      x = b.x; y = b.y; w = el.offsetWidth; h = el.offsetHeight;
    }
    if (side === 'top') return { x: x + w / 2, y };
    if (side === 'bottom') return { x: x + w / 2, y: y + h };
    if (side === 'left') return { x, y: y + h / 2 };
    return { x: x + w, y: y + h / 2 };
  }

  function getConnectionObstacles(c, fromBlockId, toBlockId, rectCache = null) {
    if (!c) return [];
    const enclosingAncestors = new Set();
    [fromBlockId, toBlockId].forEach((bid) => {
      let cur = rectCache?.get(bid)?.blk || c.blocks.find((x) => x.id === bid);
      const seen = new Set();
      while (cur && cur.parentGroupId && !seen.has(cur.id)) {
        seen.add(cur.id);
        enclosingAncestors.add(cur.parentGroupId);
        cur = rectCache?.get(cur.parentGroupId)?.blk || c.blocks.find((x) => x.id === cur.parentGroupId);
      }
    });
    if (rectCache) {
      const out = [];
      rectCache.forEach((r, id) => {
        if (!enclosingAncestors.has(id)) out.push({ id: r.id, x: r.x, y: r.y, w: r.w, h: r.h });
      });
      return out;
    }
    return c.blocks
      .filter((x) => !isBlockHiddenByCollapsedGroup(c, x) && !enclosingAncestors.has(x.id))
      .map((x) => {
        const d = getBlockWorldDims(x);
        return { id: x.id, x: x.x, y: x.y, w: d.w, h: d.h };
      });
  }

  function getConnArrowMetrics(cn) {
    if (!cn || !cn.arrow) return { mw: 0, mh: 0, refX: 0, refY: 6, pullback: 0 };
    const th = Math.max(1, Number(cn.thickness) || 2);
    const mw = Math.round(7.5 + th * 2.5);
    const mh = mw;
    const refX = 3.2;
    const pullback = Math.round(((11.4 - refX) / 12) * mw);
    return { mw, mh, refX, refY: 6, pullback };
  }

  function buildConnArrowMarkerDef(markerId, col, cn) {
    if (!cn || !cn.arrow) return '';
    const { mw, mh, refX, refY } = getConnArrowMetrics(cn);
    const safeId = String(markerId || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const safeCol = F().sanitizeColor(col, '#4f46e5');
    return `<marker id="${safeId}" viewBox="0 0 12 12" markerUnits="userSpaceOnUse" markerWidth="${mw}" markerHeight="${mh}" refX="${refX}" refY="${refY}" orient="auto"><path d="M0,1 L11.4,6 L0,11 Z" fill="${escHtml(safeCol)}"/></marker>`;
  }

  function buildRoutedConnection(c, cn, offsetX = 0, offsetY = 0, rectCache = null) {
    const fromId = getVisibleConnectionTargetId(c, cn.from.blockId);
    const toId = getVisibleConnectionTargetId(c, cn.to.blockId);
    if (fromId === toId && cn.from.blockId !== cn.to.blockId) return null;
    const fRect = rectCache?.get(fromId);
    const tRect = rectCache?.get(toId);
    const fromBlk = fRect ? fRect.blk : c.blocks.find((x) => x.id === fromId);
    const toBlk = tRect ? tRect.blk : c.blocks.find((x) => x.id === toId);
    const p1 = getAnchorWorldPoint(fromId, cn.from.side, rectCache);
    const p2 = getAnchorWorldPoint(toId, cn.to.side, rectCache);
    if (!fromBlk || !toBlk || !p1 || !p2) return null;
    const fd = fRect ? { w: fRect.w, h: fRect.h } : getBlockWorldDims(fromBlk);
    const td = tRect ? { w: tRect.w, h: tRect.h } : getBlockWorldDims(toBlk);
    const obstacles = getConnectionObstacles(c, fromId, toId, rectCache);
    return F().computeConnectionRoute({
      p1, side1: cn.from.side, fromRect: { id: fromId, x: fromBlk.x, y: fromBlk.y, w: fd.w, h: fd.h },
      p2, side2: cn.to.side, toRect: { id: toId, x: toBlk.x, y: toBlk.y, w: td.w, h: td.h },
      obstacles,
      curved: !!cn.curved,
      bendOffset: cn.bendOffset || { x: 0, y: 0 },
      offsetX,
      offsetY,
      endPullback: getConnArrowMetrics(cn).pullback
    });
  }

  function scheduleRenderConnections() {
    if (connRenderRaf) return;
    connRenderRaf = requestAnimationFrame(() => {
      connRenderRaf = null;
      renderConnections();
    });
  }

  function renderConnections() {
    if (connRenderRaf) { cancelAnimationFrame(connRenderRaf); connRenderRaf = null; }
    const svg = $('#connections-layer'), c = getActiveCanvas(); if (!c || !svg) return;
    const OFFSET = 20000; let defs = '<defs>', body = '';
    const rectCache = buildConnectionRectCache(c);
    c.connections.forEach((cn) => {
      const route = buildRoutedConnection(c, cn, OFFSET, OFFSET, rectCache);
      if (!route || !route.d) return;
      const safeId = String(cn.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
      const col = F().sanitizeColor(cn.color, '#4f46e5');
      const thick = Math.min(10, Math.max(1, Number(cn.thickness) || 2));
      defs += buildConnArrowMarkerDef(`arr-${safeId}`, col, cn);
      const dash = cn.style === 'dashed' ? '8,6' : cn.style === 'dotted' ? '2,5' : '', lw = Math.max(64, (cn.label || '').length * 7 + 18);
      body += `<g data-conn-id="${escHtml(cn.id)}"><path d="${route.d}" fill="none" stroke="rgba(0,0,0,0.001)" stroke-width="24" class="conn-hit"/><path class="conn-vis" d="${route.d}" fill="none" stroke="${escHtml(col)}" stroke-width="${thick}" ${dash?`stroke-dasharray="${dash}"`:''} ${cn.arrow?`marker-end="url(#arr-${safeId})"`:''}/>${cn.label?`<g class="conn-label-g" transform="translate(${route.lx},${route.ly})"><rect x="${-lw/2}" y="-12" width="${lw}" height="24" rx="8" fill="var(--bg-surface)" stroke="${escHtml(col)}" stroke-width="1.2"/><text x="0" y="4" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-main)">${escHtml(cn.label)}</text></g>`:''}</g>`;
    });
    svg.innerHTML = defs + '</defs>' + body;
    $$('[data-conn-id]', svg).forEach((g) => {
      const cn = c.connections.find((x) => x.id === g.dataset.connId); if (!cn) return;
      g.onpointerdown = (e) => {
        if (handMode) return;
        e.stopPropagation();
        let dragged = false;
        const st = { px: e.clientX, py: e.clientY, ox: cn.bendOffset?.x || 0, oy: cn.bendOffset?.y || 0 };
        const hitPath = $('.conn-hit', g), visPath = $('.conn-vis', g), lblG = $('.conn-label-g', g);
        const dragRectCache = buildConnectionRectCache(c);
        const mv = (ev) => {
          if (!cn.curved) return;
          if (Math.hypot(ev.clientX - st.px, ev.clientY - st.py) > 7) {
            if (!dragged) pushUndo();
            dragged = true;
          }
          if (!dragged) return;
          cn.bendOffset = { x: st.ox + ((ev.clientX - st.px) * 2) / c.viewport.zoom, y: st.oy + ((ev.clientY - st.py) * 2) / c.viewport.zoom };
          const route = buildRoutedConnection(c, cn, OFFSET, OFFSET, dragRectCache);
          if (!route || !route.d) return;
          if (hitPath) hitPath.setAttribute('d', route.d);
          if (visPath) visPath.setAttribute('d', route.d);
          if (lblG) lblG.setAttribute('transform', `translate(${route.lx},${route.ly})`);
        };
        const up = (ev) => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (dragged) persistState(); else openConnSettingsPopover(cn, ev.clientX, ev.clientY);
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      };
    });
  }

  function openConnSettingsPopover(cn, cx, cy) {
    if (handMode) return;
    closeAllPopovers();
    const pop = $('#conn-settings-popover');
    const curCol = cn.color || '#4f46e5';
    const swHtml = RAINBOW_PALETTE.map((col) => `<button type="button" class="swatch ${curCol.toLowerCase()===col.toLowerCase()?'active':''}" data-col="${col}" style="background:${col}"></button>`).join('');
    const hasBend = !!(cn.curved && (Math.abs(cn.bendOffset?.x || 0) > 1 || Math.abs(cn.bendOffset?.y || 0) > 1));
    pop.innerHTML = `<b>${t('connSettings')}</b>
      <div class="pop-row"><span>${t('label')}</span><input id="cn-lbl" class="dialog-input" style="width:150px;height:30px" value="${escHtml(cn.label||'')}"></div>
      <div class="pop-row"><span>${t('curve')}</span><select id="cn-curv" class="rt-select"><option value="1" ${cn.curved?'selected':''}>${t('flexibleCurve')}</option><option value="0" ${!cn.curved?'selected':''}>${t('straightFixed')}</option></select></div>
      <div class="pop-row"><span>${t('style')}</span><select id="cn-sty" class="rt-select"><option value="solid" ${cn.style==='solid'?'selected':''}>${t('solid')}</option><option value="dashed" ${cn.style==='dashed'?'selected':''}>${t('dashed')}</option><option value="dotted" ${cn.style==='dotted'?'selected':''}>${t('dotted')}</option></select></div>
      <div class="pop-row"><span id="cn-th-lbl">${t('thickness')} (${cn.thickness||2}px)</span><input type="range" id="cn-th" min="1" max="10" value="${cn.thickness||2}"></div>
      <div class="pop-row"><span>${t('arrow')}</span><div class="seg-toggle" role="group" aria-label="${t('arrow')}"><button type="button" id="cn-arr-on" class="seg-btn ${cn.arrow?'active':''}" data-arrow="1"><svg viewBox="0 0 18 12" width="16" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h14M11 2l4 4-4 4"/></svg>${t('arrowShow')}</button><button type="button" id="cn-arr-off" class="seg-btn ${!cn.arrow?'active':''}" data-arrow="0"><svg viewBox="0 0 18 12" width="16" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 6h14"/></svg>${t('arrowNone')}</button></div></div>
      <div><small>${t('color')}:</small><div class="palette-grid">${swHtml}</div></div>
      <div class="pop-row"><label class="custom-color-chip"><span class="custom-color-chip-dot" id="cn-col-dot" style="background:${escHtml(curCol)}"></span><span>${t('customColor')}</span><input type="color" id="cn-col" value="${escHtml(curCol)}"></label>${hasBend?`<button type="button" id="cn-reset-bend" class="ui-btn small">${t('resetBend')}</button>`:''}</div>
      <button type="button" id="cn-del" class="ui-btn small danger">${t('deleteConn')}</button>`;
    positionPopover(pop, cx + 10, cy + 10);
    const upd = () => {
      pushUndoDebounced();
      cn.label = $('#cn-lbl', pop).value;
      cn.curved = $('#cn-curv', pop).value === '1';
      cn.style = $('#cn-sty', pop).value;
      cn.thickness = +$('#cn-th', pop).value;
      cn.color = $('#cn-col', pop).value;
      const thLbl = $('#cn-th-lbl', pop); if (thLbl) thLbl.textContent = `${t('thickness')} (${cn.thickness}px)`;
      const dot = $('#cn-col-dot', pop); if (dot) dot.style.background = cn.color;
      $$('.swatch', pop).forEach((sw) => sw.classList.toggle('active', sw.dataset.col.toLowerCase() === cn.color.toLowerCase()));
      renderConnections();
      persistState();
    };
    $$('input, select', pop).forEach((el) => {
      el.addEventListener('input', upd);
      el.addEventListener('change', upd);
    });
    $$('#cn-arr-on, #cn-arr-off', pop).forEach((btn) => {
      btn.onclick = () => {
        pushUndo();
        cn.arrow = btn.dataset.arrow === '1';
        $$('#cn-arr-on, #cn-arr-off', pop).forEach((b) => b.classList.toggle('active', b === btn));
        renderConnections();
        persistState();
      };
    });
    $$('.swatch', pop).forEach((sw) => {
      sw.onclick = () => {
        $('#cn-col', pop).value = sw.dataset.col;
        upd();
      };
    });
    const resetBendBtn = $('#cn-reset-bend', pop);
    if (resetBendBtn) {
      resetBendBtn.onclick = () => {
        pushUndo();
        cn.bendOffset = { x: 0, y: 0 };
        renderConnections();
        persistState();
        openConnSettingsPopover(cn, cx, cy);
      };
    }
    $('#cn-del', pop).onclick = () => { pushUndo(); const c = getActiveCanvas(); c.connections = c.connections.filter((x) => x.id !== cn.id); closeAllPopovers(); renderWorkspace(); persistState(); };
  }

  // === СКРІПКА, КАМЕРА, ЕКСПОРТ (З ANDROID NATIVE SAVE), DRIVE ===
  function openPaperclipPopover() {
    if (handMode) return;
    const c = getActiveCanvas();
    if (!c || !savedSelectionRange || savedSelectionRange.collapsed || !document.contains(savedSelectionRange.commonAncestorContainer)) { showToast(t('selectTextFirst')); return; }
    closeAllPopovers(); const pop = $('#paperclip-popover'), r = $('#tb-paperclip').getBoundingClientRect();
    const srcBlockEl = (savedSelectionRange.commonAncestorContainer.nodeType === 3 ? savedSelectionRange.commonAncestorContainer.parentElement : savedSelectionRange.commonAncestorContainer)?.closest('.g-block');
    const srcId = srcBlockEl?.dataset?.id;
    const targets = c.blocks.filter((b) => b.id !== srcId);
    if (!targets.length) { showToast(t('selectTextFirst')); return; }
    pop.innerHTML = `<b>${t('linkPrompt')}</b>` + targets.map((b) => `<button class="pop-item" data-target="${b.id}">📎 ${escHtml(b.title || t('untitledCanvas'))}</button>`).join('');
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
    let cur = b, uncollapsed = false, seen = new Set();
    while (cur && cur.parentGroupId && !seen.has(cur.id)) {
      seen.add(cur.id);
      const p = c.blocks.find((x) => x.id === cur.parentGroupId);
      if (!p) break;
      if (p.collapsed) { p.collapsed = false; uncollapsed = true; }
      cur = p;
    }
    if (uncollapsed) renderWorkspace();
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

  function copySketchBitmaps(srcRoot, cloneRoot) {
    const srcCanvases = $$('canvas.g-sketch-canvas', srcRoot);
    const dstCanvases = $$('canvas.g-sketch-canvas', cloneRoot);
    srcCanvases.forEach((src, i) => {
      const dst = src.dataset.sketchId
        ? $(`canvas.g-sketch-canvas[data-sketch-id="${src.dataset.sketchId}"]`, cloneRoot)
        : dstCanvases[i];
      if (!dst) return;
      dst.width = src.width; dst.height = src.height;
      const ctx = dst.getContext('2d');
      if (ctx) ctx.drawImage(src, 0, 0);
    });
  }

  function rgbCssToHex(cssColor, fallback = '#4f46e5') {
    const m = String(cssColor || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return /^#[0-9a-f]{6}$/i.test(cssColor || '') ? cssColor : fallback;
    return '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  }

  function bakeComputedBlockStyles(srcDom, cloneDom, blk, posX, posY, themeColors) {
    const cs = getComputedStyle(srcDom);
    const bWidth = blk.isGroup ? 2 : Math.max(0, Number(blk.borderWidth ?? 2));
    const borderCol = cs.outlineColor && cs.outlineColor !== 'none' ? cs.outlineColor : (cs.borderTopColor || themeColors.borderUi);
    const halfOut = bWidth / 2;
    const rawW = srcDom.offsetWidth;
    const rawH = srcDom.offsetHeight;

    cloneDom.style.left = (posX - halfOut) + 'px';
    cloneDom.style.top = (posY - halfOut) + 'px';
    cloneDom.style.width = (rawW + bWidth) + 'px';
    cloneDom.style.height = blk.collapsed ? 'auto' : (rawH + bWidth) + 'px';
    cloneDom.style.minWidth = '0';
    cloneDom.style.minHeight = '0';
    cloneDom.style.maxWidth = 'none';
    cloneDom.style.boxSizing = 'border-box';
    cloneDom.style.outline = 'none';
    cloneDom.style.border = bWidth > 0 ? `${bWidth}px solid ${borderCol}` : 'none';
    cloneDom.style.borderRadius = cs.borderRadius;
    cloneDom.style.backgroundColor = cs.backgroundColor;
    cloneDom.style.backgroundImage = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : 'none';
    cloneDom.style.color = cs.color;
    cloneDom.style.animation = 'none';
    cloneDom.style.transition = 'none';

    if (srcDom.classList.contains('selected') || srcDom.classList.contains('multi-selected')) {
      cloneDom.style.boxShadow = blk.isGroup ? '0 6px 24px rgba(15, 23, 42, 0.14)' : themeColors.shadowSm;
    } else {
      cloneDom.style.boxShadow = cs.boxShadow;
    }

    const srcHdr = $('.g-block-header', srcDom), dstHdr = $('.g-block-header', cloneDom);
    if (srcHdr && dstHdr) {
      const hcs = getComputedStyle(srcHdr);
      dstHdr.style.backgroundColor = hcs.backgroundColor;
      dstHdr.style.backgroundImage = hcs.backgroundImage;
      dstHdr.style.borderBottomWidth = hcs.borderBottomWidth;
      dstHdr.style.borderBottomStyle = hcs.borderBottomStyle;
      dstHdr.style.borderBottomColor = hcs.borderBottomColor;
      dstHdr.style.borderRadius = hcs.borderRadius;
      dstHdr.style.color = hcs.color;
    }

    const srcBadge = $('.g-group-badge', srcDom), dstBadge = $('.g-group-badge', cloneDom);
    if (srcBadge && dstBadge) {
      const bcs = getComputedStyle(srcBadge);
      dstBadge.style.backgroundColor = bcs.backgroundColor;
      dstBadge.style.color = bcs.color;
    }

    const srcHint = $('.g-group-drop-hint', srcDom), dstHint = $('.g-group-drop-hint', cloneDom);
    if (srcHint && dstHint) {
      const dhcs = getComputedStyle(srcHint);
      dstHint.style.borderColor = dhcs.borderColor;
      dstHint.style.color = dhcs.color;
    }

    const srcTs = $('.g-block-timestamp', srcDom), dstTs = $('.g-block-timestamp', cloneDom);
    if (srcTs && dstTs) {
      const tcs = getComputedStyle(srcTs);
      dstTs.style.color = tcs.color;
      dstTs.style.opacity = tcs.opacity;
    }

    const srcBody = $('.g-block-body', srcDom), dstBody = $('.g-block-body', cloneDom);
    if (srcBody && dstBody) {
      dstBody.style.overflow = 'hidden';
      if (srcBody.scrollTop > 0) {
        const inner = document.createElement('div');
        inner.style.cssText = `display:flex;flex-direction:column;gap:10px;margin-top:-${srcBody.scrollTop}px;`;
        while (dstBody.firstChild) inner.appendChild(dstBody.firstChild);
        dstBody.appendChild(inner);
      }
    }

    const srcCells = $$('.g-table td, .g-table th', srcDom);
    const dstCells = $$('.g-table td, .g-table th', cloneDom);
    srcCells.forEach((sc, i) => {
      if (!dstCells[i]) return;
      const ccs = getComputedStyle(sc);
      dstCells[i].style.borderColor = ccs.borderTopColor;
      dstCells[i].style.color = ccs.color;
    });

    const srcChips = $$('.g-backlink-chip', srcDom);
    const dstChips = $$('.g-backlink-chip', cloneDom);
    srcChips.forEach((sc, i) => {
      if (!dstChips[i]) return;
      const ccs = getComputedStyle(sc);
      dstChips[i].style.backgroundColor = ccs.backgroundColor;
      dstChips[i].style.borderColor = ccs.borderTopColor;
      dstChips[i].style.color = ccs.color;
    });

    const srcLinks = $$('a.block-link', srcDom);
    const dstLinks = $$('a.block-link', cloneDom);
    srcLinks.forEach((sl, i) => {
      if (!dstLinks[i]) return;
      const lcs = getComputedStyle(sl);
      dstLinks[i].style.backgroundColor = lcs.backgroundColor;
      dstLinks[i].style.color = lcs.color;
    });
  }

  async function rasterizeObjectFitImages(rootEl) {
    const imgs = $$('.g-img-wrap img', rootEl);
    await Promise.all(imgs.map(async (img) => {
      const fit = img.style.objectFit || 'contain';
      if (fit !== 'cover' && fit !== 'contain') return;
      if (!img.complete && typeof img.decode === 'function') {
        try { await img.decode(); } catch {}
      }
      if (!img.naturalWidth || !img.naturalHeight) return;
      const wrap = img.parentElement;
      const w = Math.round(wrap?.clientWidth || img.clientWidth || parseInt(wrap?.style.width || '0', 10));
      const h = Math.round(wrap?.clientHeight || img.clientHeight || parseInt(wrap?.style.height || '0', 10));
      if (w < 2 || h < 2) return;
      try {
        const dpr = 2;
        const cvs = document.createElement('canvas');
        cvs.width = w * dpr;
        cvs.height = h * dpr;
        const ctx = cvs.getContext('2d');
        if (!ctx) return;
        const iw = img.naturalWidth, ih = img.naturalHeight;
        const scale = fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
        const dw = iw * scale * dpr, dh = ih * scale * dpr;
        const dx = (cvs.width - dw) / 2, dy = (cvs.height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
        img.src = cvs.toDataURL('image/png');
        img.style.objectFit = 'fill';
      } catch {}
    }));
  }

  async function runExport(singleBlock, type) {
    closeAllPopovers();
    const isDark = state.theme === 'dark';
    const bg = isDark ? '#121418' : '#f4f5f7';
    const themeColors = {
      surface: isDark ? '#1b1e24' : '#ffffff',
      textMain: isDark ? '#f3f4f6' : '#111827',
      borderUi: isDark ? '#2e3440' : '#e2e5ea',
      shadowSm: isDark ? '0 3px 12px rgba(0, 0, 0, 0.35)' : '0 2px 10px rgba(15, 23, 42, 0.06)'
    };
    if (typeof window.html2canvas !== 'function') {
      if (type === 'pdf') window.print();
      else showToast(t('exportUnavailable'));
      return;
    }

    const c = getActiveCanvas();
    let targetEl = null, tempClone = null, fullW = 0, fullH = 0;

    if (c) {
      let exportIds = new Set();
      if (singleBlock && selectedBlockId) {
        const selBlk = c.blocks.find((x) => x.id === selectedBlockId);
        if (selBlk) {
          exportIds.add(selBlk.id);
          if (selBlk.isGroup && !selBlk.collapsed) {
            getGroupDescendants(c, selBlk.id).forEach((dId) => {
              const db = c.blocks.find((x) => x.id === dId);
              if (db && !isBlockHiddenByCollapsedGroup(c, db)) exportIds.add(dId);
            });
          }
        }
      } else {
        c.blocks.forEach((b) => {
          if (!isBlockHiddenByCollapsedGroup(c, b)) exportIds.add(b.id);
        });
      }

      const exportBlocks = c.blocks
        .filter((b) => exportIds.has(b.id) && $(`.g-block[data-id="${b.id}"]`))
        .sort((a, b) => {
          const da = getGroupDepth(c, a), db = getGroupDepth(c, b);
          if (da !== db) return da - db;
          return getEffectiveZ(c, a) - getEffectiveZ(c, b);
        });

      if (exportBlocks.length) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        exportBlocks.forEach((blk) => {
          const dom = $(`.g-block[data-id="${blk.id}"]`);
          const bPad = blk.isGroup ? 1 : Math.max(0, Number(blk.borderWidth ?? 2)) / 2;
          minX = Math.min(minX, blk.x - bPad);
          minY = Math.min(minY, blk.y - bPad);
          maxX = Math.max(maxX, blk.x + dom.offsetWidth + bPad);
          maxY = Math.max(maxY, blk.y + dom.offsetHeight + bPad);
        });

        const exportRoutes = [];
        if (exportIds.size > 1 && c.connections.length) {
          c.connections.forEach((cn) => {
            const fromId = getVisibleConnectionTargetId(c, cn.from.blockId);
            const toId = getVisibleConnectionTargetId(c, cn.to.blockId);
            if (!exportIds.has(fromId) || !exportIds.has(toId)) return;
            const route = buildRoutedConnection(c, cn, 0, 0);
            if (!route || !route.d) return;
            exportRoutes.push({ cn, route });
            (route.pts || []).forEach((pt) => {
              minX = Math.min(minX, pt.x - 14);
              minY = Math.min(minY, pt.y - 14);
              maxX = Math.max(maxX, pt.x + 14);
              maxY = Math.max(maxY, pt.y + 14);
            });
            if (cn.label) {
              const lw = Math.max(64, cn.label.length * 7 + 18);
              minX = Math.min(minX, route.lx - lw / 2 - 6);
              minY = Math.min(minY, route.ly - 16);
              maxX = Math.max(maxX, route.lx + lw / 2 + 6);
              maxY = Math.max(maxY, route.ly + 16);
            }
          });
        }

        const pad = singleBlock ? 28 : 48;
        fullW = Math.max(singleBlock ? 200 : 400, Math.ceil(maxX - minX + pad * 2));
        fullH = Math.max(singleBlock ? 120 : 300, Math.ceil(maxY - minY + pad * 2));
        const offX = -minX + pad, offY = -minY + pad;

        tempClone = document.createElement('div');
        tempClone.style.cssText = `position:absolute;left:0;top:0;z-index:-10;width:${fullW}px;height:${fullH}px;background:${bg};overflow:hidden;pointer-events:none;`;
        const worldWrap = document.createElement('div');
        worldWrap.style.cssText = `position:relative;width:${fullW}px;height:${fullH}px;`;

        exportBlocks.forEach((blk, idx) => {
          const dom = $(`.g-block[data-id="${blk.id}"]`);
          const clone = dom.cloneNode(true);
          clone.classList.remove('selected', 'multi-selected', 'drop-target-hover', 'drop-leaving', 'overlap-warning', 'block-appear');
          $$('.resize-handle, .conn-anchor, .g-header-btn, .g-lock-btn, .g-drag-handle', clone).forEach((n) => n.remove());
          bakeComputedBlockStyles(dom, clone, blk, blk.x + offX, blk.y + offY, themeColors);
          clone.style.zIndex = String(10 + idx);
          copySketchBitmaps(dom, clone);
          worldWrap.appendChild(clone);
        });

        if (exportRoutes.length) {
          let svgDefs = '<defs>', svgBody = '';
          exportRoutes.forEach(({ cn }) => {
            const route = buildRoutedConnection(c, cn, offX, offY);
            if (!route || !route.d) return;
            const col = cn.color || '#4f46e5';
            svgDefs += buildConnArrowMarkerDef(`exp-arr-${cn.id}`, col, cn);
            const dash = cn.style === 'dashed' ? '8,6' : cn.style === 'dotted' ? '2,5' : '';
            const lw = Math.max(64, (cn.label || '').length * 7 + 18);
            svgBody += `<g><path d="${route.d}" fill="none" stroke="${col}" stroke-width="${cn.thickness||2}" ${dash?`stroke-dasharray="${dash}"`:''} ${cn.arrow?`marker-end="url(#exp-arr-${cn.id})"`:''}/>${cn.label?`<g transform="translate(${route.lx},${route.ly})"><rect x="${-lw/2}" y="-12" width="${lw}" height="24" rx="8" fill="${themeColors.surface}" stroke="${col}" stroke-width="1.2"/><text x="0" y="4" text-anchor="middle" font-size="11.5" font-weight="600" font-family="system-ui, -apple-system, sans-serif" fill="${themeColors.textMain}">${escHtml(cn.label)}</text></g>`:''}</g>`;
          });
          if (svgBody) {
            const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svgEl.setAttribute('width', String(fullW));
            svgEl.setAttribute('height', String(fullH));
            svgEl.setAttribute('viewBox', `0 0 ${fullW} ${fullH}`);
            svgEl.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;z-index:5000;';
            svgEl.innerHTML = svgDefs + '</defs>' + svgBody;
            worldWrap.appendChild(svgEl);
          }
        }

        tempClone.appendChild(worldWrap);
        document.body.appendChild(tempClone);
        await rasterizeObjectFitImages(tempClone);
        targetEl = tempClone;
      } else if (!singleBlock) {
        const vp = $('#canvas-viewport');
        fullW = vp.clientWidth || window.innerWidth;
        fullH = vp.clientHeight || window.innerHeight;
        targetEl = vp;
      }
    }

    if (!targetEl) return;
    try {
      const baseScale = (fullW * fullH > 9000000) ? 1.5 : 2;
      const maxSide = Math.max(fullW, fullH, 1);
      const area = Math.max(fullW * fullH, 1);
      const exportScale = Math.max(0.25, Math.min(baseScale, 12000 / maxSide, Math.sqrt(48000000 / area)));
      if (exportScale < 0.99) showToast(t('exportTooLarge'));
      const canvasImg = await window.html2canvas(targetEl, {
        backgroundColor: bg,
        scale: exportScale,
        useCORS: true,
        logging: false,
        width: fullW,
        height: fullH,
        windowWidth: Math.max(window.innerWidth, fullW),
        windowHeight: Math.max(window.innerHeight, fullH),
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0
      });
      const dataUrl = canvasImg.toDataURL('image/png'), fname = `grimoire-${Date.now()}.${type}`;
      if (type === 'png') {
        F().saveDataUrlOrText(dataUrl, fname, 'image/png', false, (path) => showToast(t('savedToDownloads') + path));
      } else if (window.jspdf?.jsPDF) {
        const { jsPDF } = window.jspdf;
        const logicalW = canvasImg.width / exportScale;
        const logicalH = canvasImg.height / exportScale;
        const wPt = Math.max(100, logicalW * 0.75);
        const hPt = Math.max(100, logicalH * 0.75);
        const pdf = new jsPDF({
          orientation: wPt >= hPt ? 'l' : 'p',
          unit: 'pt',
          format: [wPt, hPt]
        });
        pdf.addImage(dataUrl, 'PNG', 0, 0, wPt, hPt, undefined, 'FAST');
        F().saveDataUrlOrText(pdf.output('datauristring'), fname, 'application/pdf', false, (path) => showToast(t('savedToDownloads') + path));
      } else window.print();
    } finally { if (tempClone) tempClone.remove(); }
  }

  function openDriveDialog() {
    const isNativeOrFile = !!window.GrimoireNative || location.protocol === 'file:';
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
            catch (err) { $('#gd-status', card).textContent = 'Sync error: ' + err.message; }
          }
        }).requestAccessToken();
      };
    });
  }

  async function driveFetchJson(url, opts) {
    const resp = await fetch(url, opts);
    if (!resp.ok) {
      if (resp.status === 401) driveToken = null;
      throw new Error(`HTTP ${resp.status}`);
    }
    return resp.json();
  }

  async function syncWithGoogleDrive() {
    if (!driveToken) return;
    const headers = { Authorization: `Bearer ${driveToken}` };
    const q = encodeURIComponent("name='Grimoire_Canvases' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    const res = await driveFetchJson(`https://www.googleapis.com/drive/v3/files?q=${q}`, { headers });
    let folderId = res.files?.[0]?.id;
    if (!folderId) {
      const cr = await driveFetchJson('https://www.googleapis.com/drive/v3/files', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Grimoire_Canvases', mimeType: 'application/vnd.google-apps.folder' }) });
      folderId = cr.id;
    }
    const listQ = encodeURIComponent(`'${folderId}' in parents and mimeType='application/json' and trashed=false`);
    const remoteList = await driveFetchJson(`https://www.googleapis.com/drive/v3/files?q=${listQ}&fields=files(id,name)`, { headers });
    const remoteByName = new Map();
    const deletedSet = new Set(state.deletedCanvasIds || []);
    for (const f of (remoteList.files || [])) {
      remoteByName.set(f.name, f.id);
      const cidFromName = f.name.endsWith('.json') ? f.name.slice(0, -5) : '';
      if (deletedSet.has(cidFromName)) {
        try { await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}`, { method: 'DELETE', headers }); } catch {}
        continue;
      }
      try {
        const rc = await driveFetchJson(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`, { headers });
        if (rc && typeof rc.id === 'string' && Array.isArray(rc.blocks)) {
          const norm = F().normalizeImportedCanvas(rc);
          const idx = state.canvases.findIndex((c) => c.id === norm.id);
          if (idx === -1) state.canvases.push(norm);
          else if ((norm.updatedAt || 0) > (state.canvases[idx].updatedAt || 0)) state.canvases[idx] = norm;
        }
      } catch {}
    }
    state.deletedCanvasIds = [];
    persistState(true); renderCanvasList();
    for (const c of state.canvases) {
      const fileName = `${c.id}.json`, existingId = remoteByName.get(fileName);
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(existingId ? { name: fileName } : { name: fileName, parents: [folderId] })], { type: 'application/json' }));
      form.append('file', new Blob([JSON.stringify(c)], { type: 'application/json' }));
      await driveFetchJson(existingId ? `https://www.googleapis.com/upload/drive/v3/files/${existingId}?uploadType=multipart` : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', { method: existingId ? 'PATCH' : 'POST', headers, body: form });
    }
  }

  function closeAllPopovers() {
    const bsPop = $('#block-settings-popover');
    if (bsPop && !bsPop.classList.contains('hidden') && typeof bsPop._flushPendingDims === 'function') {
      const flush = bsPop._flushPendingDims;
      bsPop._flushPendingDims = null;
      flush();
    }
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest('.floating-panel:not(.richtext-bar):not(.multi-select-bar)')) {
      try { ae.blur(); } catch {}
    }
    $$('.floating-panel:not(.richtext-bar):not(.multi-select-bar)').forEach((p) => p.classList.add('hidden'));
  }
  function positionPopover(pop, left, top) {
    pop.classList.remove('hidden'); const vw = window.innerWidth, vh = window.innerHeight, r = pop.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(left, vw - r.width - 8)) + 'px'; pop.style.top = Math.max(58, Math.min(top, vh - r.height - 8)) + 'px';
  }

  function cloneEmbeddedItemsWithNewIds(list) {
    if (!Array.isArray(list) || !list.length) return [];
    return JSON.parse(JSON.stringify(list)).map((item) => ({ ...item, id: uid() }));
  }

  function spawnBlock(opts) {
    const c = getActiveCanvas(); if (!c) return null;
    const pt = screenToWorld(window.innerWidth / 2, window.innerHeight / 2);
    const w = opts.w || 300;
    const hVal = (opts.h && opts.h !== 'auto') ? Number(opts.h) : 160;
    const freePos = findNonOverlappingPosition(c, pt.x - w / 2, pt.y - hVal / 2, w, hVal, null, null, 22);
    const maxEffectiveZ = c.blocks.reduce((mx, xBlk) => Math.max(mx, getEffectiveZ(c, xBlk)), 10);
    const isContainer = !!(opts.isGroup || opts.isSection);
    const b = {
      id: uid(),
      x: freePos.x, y: freePos.y,
      width: opts.w || 300, height: opts.h || 'auto',
      manualWidth: !!opts.manualWidth, manualHeight: !!opts.manualHeight,
      zIndex: maxEffectiveZ + 1,
      locked: false, collapsed: false, isSection: false, isGroup: isContainer,
      groupLayout: (opts.groupLayout === 'column' || opts.groupLayout === 'grid') ? opts.groupLayout : 'free',
      parentGroupId: null,
      title: opts.title || t('defaultBlockTitle'), html: opts.html || '<p><br></p>',
      tables: cloneEmbeddedItemsWithNewIds(opts.tables),
      images: cloneEmbeddedItemsWithNewIds(opts.images),
      audios: [],
      sketches: cloneEmbeddedItemsWithNewIds(opts.sketches),
      bgColor: opts.bgColor || '', textColor: opts.textColor || '', borderColor: opts.borderColor || '', borderWidth: opts.borderWidth ?? 2, highlightColor: opts.highlightColor || '',
      updatedAt: nowStr()
    };
    c.blocks.push(b); newlySpawnedBlockIds.add(b.id); selectedBlockId = b.id; return b;
  }

  function ensureTargetBlock() {
    const c = getActiveCanvas(); let b = c.blocks.find((x) => x.id === selectedBlockId) || c.blocks[0];
    if (!b) b = spawnBlock({ title: t('defaultBlockTitle'), html: '' });
    return b;
  }

  function applyRichFormatCommand(cmd, val = null, restoreSelection = false) {
    const c = getActiveCanvas(); if (!c) return;
    let richEl = null;
    if (restoreSelection && savedSelectionRange && document.contains(savedSelectionRange.commonAncestorContainer)) {
      const n = savedSelectionRange.commonAncestorContainer;
      richEl = (n.nodeType === 3 ? n.parentElement : n)?.closest('.g-rich-content');
      if (richEl && document.activeElement?.type !== 'color') {
        richEl.focus({ preventScroll: true });
      }
      const sel = window.getSelection();
      if (sel) { sel.removeAllRanges(); sel.addRange(savedSelectionRange); }
    }
    const sel = window.getSelection();
    if (!richEl && sel && sel.rangeCount > 0) {
      const n = sel.getRangeAt(0).commonAncestorContainer;
      richEl = (n.nodeType === 3 ? n.parentElement : n)?.closest('.g-rich-content');
    }
    if (!richEl && activeRichBlockId) {
      richEl = $(`.g-block[data-id="${activeRichBlockId}"] .g-rich-content`);
      if (richEl && document.activeElement?.type !== 'color') richEl.focus({ preventScroll: true });
    }
    if (!richEl) return;
    pushUndoDebounced();
    document.execCommand(cmd, false, val);
    const blockEl = richEl.closest('.g-block');
    const blk = blockEl ? c.blocks.find((x) => x.id === blockEl.dataset.id) : null;
    if (blk) {
      blk.html = richEl.innerHTML;
      markBlockEdited(blk, blockEl);
      persistState();
    }
    if (sel && sel.rangeCount > 0) savedSelectionRange = sel.getRangeAt(0).cloneRange();
  }

  window.handleGrimoireShare = () => {
    const payload = F().consumeAndroidShare(); if (!payload) return;
    if (!state.canvases.length) state.canvases = [createCanvasObject()];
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
    if ($('#tb-hand')) $('#tb-hand').onclick = () => setHandMode(!handMode);
    $('#tb-new-block').onclick = () => { if (handMode) return; pushUndo(); spawnBlock({ title: t('defaultBlockTitle') }); renderWorkspace(); persistState(); };
    $('#tb-table').onclick = () => { if (handMode) return; pushUndo(); const b = ensureTargetBlock(); b.tables = b.tables || []; b.tables.push({ id: uid(), gridColor: '#9ca3af', rows: [['Header 1', 'Header 2', 'Header 3'], ['', '', ''], ['', '', '']] }); markBlockEdited(b); renderWorkspace(); persistState(); };
    $('#tb-connect').onclick = () => { if (handMode) return; connectMode = !connectMode; connectSource = null; $('#tb-connect').classList.toggle('active', connectMode); $('#workspace-view').classList.toggle('connect-mode', connectMode); };
    $('#tb-image').onclick = () => {
      if (handMode) return;
      const inp = $('#hidden-image-input');
      inp.onchange = async (e) => {
        const file = e.target.files[0]; if (!file) return;
        try {
          const url = await F().readImageAsOptimizedDataUrl(file);
          pushUndo(); const b = ensureTargetBlock(); b.images = b.images || [];
          b.images.push({ id: uid(), src: url, width: 240, height: 0, radius: 6, borderWidth: 0, fit: 'contain' });
          markBlockEdited(b); renderWorkspace(); persistState();
        } catch {}
        inp.value = '';
      };
      inp.click();
    };
    $('#tb-templates').onclick = (e) => {
      e.stopPropagation(); if (handMode) return;
      const pop = $('#templates-popover'), was = pop.classList.contains('hidden'); closeAllPopovers();
      const cw = $('#custom-templates-list'); cw.innerHTML = '';
      (state.customTemplates || []).forEach((tpl) => {
        const row = document.createElement('div'); row.className = 'tpl-item-row';
        const btn = document.createElement('button'); btn.className = 'pop-item'; btn.textContent = '★ ' + tpl.title;
        btn.onclick = () => { if (handMode) return; pushUndo(); spawnBlock(JSON.parse(JSON.stringify(tpl))); closeAllPopovers(); renderWorkspace(); persistState(); };
        const delBtn = document.createElement('button'); delBtn.className = 'icon-mini-btn'; delBtn.title = t('delete'); delBtn.innerHTML = '✕';
        delBtn.onclick = (ev) => {
          ev.stopPropagation();
          state.customTemplates = state.customTemplates.filter((x) => x.id !== tpl.id);
          persistState(); row.remove();
        };
        row.appendChild(btn); row.appendChild(delBtn);
        cw.appendChild(row);
      });
      if (was) positionPopover(pop, e.currentTarget.getBoundingClientRect().left, e.currentTarget.getBoundingClientRect().bottom + 8);
    };
    $$('#templates-popover > .pop-item').forEach((btn) => {
      btn.onclick = () => {
        if (handMode) return;
        pushUndo(); const tpl = btn.dataset.tpl;
        if (tpl === 'container' || tpl === 'group' || tpl === 'section') spawnBlock({ title: btn.textContent, html: '<p><br></p>', isGroup: true, w: 460, h: 320 });
        else spawnBlock({ title: btn.textContent, html: '<p><br></p>' });
        closeAllPopovers(); renderWorkspace(); persistState();
      };
    });

    const pcBtn = $('#tb-paperclip');
    pcBtn.addEventListener('pointerdown', (e) => e.preventDefault());
    pcBtn.onclick = (e) => { e.stopPropagation(); if (handMode) return; openPaperclipPopover(); };
    $('#tb-locate').onclick = () => { const c = getActiveCanvas(); if (c?.blocks[0]) focusCameraOnBlock(c.blocks[0].id); };
    $('#tb-zoom-in').onclick = () => zoomAt(1.15, null, null, true);
    $('#tb-zoom-out').onclick = () => zoomAt(0.85, null, null, true);
    $('#tb-zoom-reset').onclick = () => { const c = getActiveCanvas(); if (c) zoomAt(1 / c.viewport.zoom, null, null, true); };
    $('#tb-export').onclick = (e) => { e.stopPropagation(); openExportPopover(); };
    $('#btn-undo').onclick = () => { if (!handMode) performUndo(); };
    $('#btn-redo').onclick = () => { if (!handMode) performRedo(); };

    const syncRtColorIndicator = (col) => {
      if (col) lastRichColor = col;
      const bar = $('#rt-color-bar');
      if (bar) bar.setAttribute('stroke', lastRichColor);
    };

    const openRichColorPopover = () => {
      if (handMode) return;
      const pop = $('#rt-color-popover'), btn = $('#rt-color-btn');
      const wasHidden = pop.classList.contains('hidden');
      closeAllPopovers();
      if (!wasHidden) return;
      const c = getActiveCanvas();
      const blk = c?.blocks.find((x) => x.id === (activeRichBlockId || selectedBlockId));
      const defaultCol = blk?.textColor || (state.theme === 'dark' ? '#f3f4f6' : '#111827');
      const swHtml = `<button type="button" class="swatch" data-col="" title="${t('resetDefault')}">✕</button>` +
        RAINBOW_PALETTE.map((col) => `<button type="button" class="swatch ${lastRichColor.toLowerCase()===col.toLowerCase()?'active':''}" data-col="${col}" style="background:${col}"></button>`).join('');
      pop.innerHTML = `<b>${t('textColor')}</b>
        <div class="palette-grid">${swHtml}</div>
        <div class="pop-row"><label class="custom-color-chip"><span class="custom-color-chip-dot" id="rt-custom-dot" style="background:${escHtml(lastRichColor)}"></span><span>${t('customColor')}</span><input type="color" id="rt-custom-col" value="${escHtml(lastRichColor)}"></label></div>`;
      const r = btn.getBoundingClientRect();
      positionPopover(pop, r.left, r.bottom + 8);
      $$('.swatch', pop).forEach((sw) => {
        sw.onmousedown = (e) => e.preventDefault();
        sw.onclick = () => {
          const picked = sw.dataset.col || defaultCol;
          syncRtColorIndicator(picked);
          applyRichFormatCommand('foreColor', picked, true);
          closeAllPopovers();
        };
      });
      const customInp = $('#rt-custom-col', pop);
      const applyCustom = (picked, closePop = false) => {
        syncRtColorIndicator(picked);
        const dot = $('#rt-custom-dot', pop); if (dot) dot.style.background = picked;
        if (closePop) closeAllPopovers();
        applyRichFormatCommand('foreColor', picked, true);
      };
      customInp.oninput = (e) => applyCustom(e.target.value, false);
      customInp.onchange = (e) => applyCustom(e.target.value, true);
    };

    $$('#richtext-bar .rt-btn[data-cmd]').forEach((btn) => {
      btn.onmousedown = (e) => e.preventDefault();
      btn.onclick = () => { if (!handMode) applyRichFormatCommand(btn.dataset.cmd, null, false); };
    });
    $('#rt-font').onchange = (e) => { if (!handMode) applyRichFormatCommand('fontName', e.target.value, true); };
    $('#rt-size').onchange = (e) => { if (!handMode) applyRichFormatCommand('fontSize', e.target.value, true); };
    const rtColBtn = $('#rt-color-btn');
    if (rtColBtn) {
      rtColBtn.onmousedown = (e) => e.preventDefault();
      rtColBtn.onclick = (e) => { e.stopPropagation(); openRichColorPopover(); };
    }
    $('#rt-voice').onclick = () => {
      if (handMode) return;
      F().toggleVoiceRecord(
        $('#rt-voice'),
        () => { pushUndo(); return ensureTargetBlock(); },
        (b) => { markBlockEdited(b); renderWorkspace(); persistState(); },
        () => showToast(t('micDenied')),
        () => showToast(t('voiceUnsupported'))
      );
    };
    $('#rt-sketch').onclick = () => { if (handMode) return; pushUndo(); const b = ensureTargetBlock(); b.sketches = b.sketches || []; b.sketches.push({ id: uid(), dataUrl: '' }); markBlockEdited(b); renderWorkspace(); persistState(); };

    document.addEventListener('selectionchange', () => {
      if (handMode) return;
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const r = sel.getRangeAt(0), node = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : r.commonAncestorContainer;
        const rich = node && node.closest('.g-rich-content');
        if (rich) {
          savedSelectionRange = r.cloneRange();
          const blkDom = rich.closest('.g-block');
          if (blkDom) activeRichBlockId = blkDom.dataset.id;
          const nodeEl = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : r.commonAncestorContainer;
          if (nodeEl) {
            const hex = rgbCssToHex(getComputedStyle(nodeEl).color, '');
            if (hex) syncRtColorIndicator(hex);
          }
        }
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#app-dialog').classList.contains('hidden')) {
        if ($$('.floating-panel:not(.richtext-bar):not(.multi-select-bar):not(.hidden)').length) {
          closeAllPopovers();
          return;
        }
      }
      if (e.key === 'Alt' && activeCanvasId) {
        $('#workspace-view').classList.add('xray-mode');
      }
      if (!activeCanvasId || !$('#app-dialog').classList.contains('hidden')) return;
      if (handMode) return;
      const ae = document.activeElement;
      if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable)) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) performRedo(); else performUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        performRedo();
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'Alt') $('#workspace-view').classList.remove('xray-mode');
    });
    window.addEventListener('blur', () => {
      $('#workspace-view').classList.remove('xray-mode');
    });
    window.addEventListener('beforeunload', () => persistState(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden) persistState(true); });
  }

  async function init() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    const saved = await idb.get('app_state');
    if (saved && Array.isArray(saved.canvases) && saved.canvases.length) {
      state = { lang: 'en', theme: 'light', customTemplates: [], driveClientId: '', deletedCanvasIds: [], ...saved };
      state.canvases = state.canvases.map((c) => F().normalizeImportedCanvas(c));
      state.customTemplates = (state.customTemplates || []).map((tpl) => F().normalizeImportedTemplate(tpl));
    } else {
      if (saved && typeof saved === 'object') state = { ...state, ...saved };
      state.canvases = [createCanvasObject()];
    }
    applyTheme(); await loadLogoAsset(); bindEvents(); setupViewportInteractions(); applyLanguage();
    setTimeout(() => {
      $('#splash-screen').style.opacity = '0';
      setTimeout(() => { $('#splash-screen').classList.add('hidden'); $('#menu-view').classList.remove('hidden'); window.handleGrimoireShare(); }, 360);
    }, 1050);
  }

  init();
})();