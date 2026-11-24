(() => {
  'use strict';

  // === ЗАПАСНИЙ SVG-СИЛУЕТ КОЗЛА/ДЕМОНА (якщо немає logo.png) ===
  const FALLBACK_SVG = `<svg viewBox="0 0 120 120" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M44 10c4 10 2 22-4 30 6-4 13-6 20-6s14 2 20 6c-6-8-8-20-4-30 12 12 16 28 8 42 12 0 24 6 32 14-12 6-24 8-34 5-4 8-10 14-12 20 3 6 8 10 14 13l-14 4-10 10-10-10-14-4c6-3 11-7 14-13-2-6-8-12-12-20-10 3-22 1-34-5 8-8 20-14 32-14-8-14-4-30 8-42zm-3 44l-5 9 5 9 5-9-5-9zm38 0l-5 9 5 9 5-9-5-9z" fill-rule="evenodd"/>
  </svg>`;

  // Палітра: 7 кольорів веселки (звичайний, пастельний, освітлений, затемнений) + білий і чорний
  const RAINBOW_PALETTE = [
    '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6',
    '#fda4af', '#fdba74', '#fde047', '#86efac', '#67e8f9', '#93c5fd', '#c4b5fd',
    '#fecdd3', '#ffedd5', '#fef9c3', '#dcfce7', '#cffafe', '#dbeafe', '#ede9fe',
    '#991b1b', '#9a3412', '#854d0e', '#166534', '#155e75', '#1e40af', '#5b21b6',
    '#ffffff', '#111827'
  ];

  // Іконки панелі для стартової таблиці (колір currentColor)
  const TOOL_ICONS_SVG = {
    home: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2L9 7l-6-2 3 6-4 4 6 1 4 6 4-6 6-1-4-4 3-6-6 2z"/></svg>',
    newBlock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
    shapes: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="9" height="9" rx="1"/><circle cx="16" cy="8" r="5"/></svg>',
    table: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
    connect: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M8.5 15.5L15.5 8.5M12 6h6v6"/></svg>',
    image: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-4 4-3-3-6 6"/></svg>',
    templates: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M10 9v11"/></svg>',
    paperclip: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    theme: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    locate: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>',
    export: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  // === СХОВИЩЕ IndexedDB + localStorage ===
  const DB_NAME = 'grimoire_db';
  const STORE_NAME = 'state';

  const idb = {
    open() {
      return new Promise((res, rej) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
        req.onsuccess = () => res(req.result);
        req.onerror = () => rej(req.error);
      });
    },
    async get(key) {
      try {
        const db = await this.open();
        return await new Promise((res, rej) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const r = tx.objectStore(STORE_NAME).get(key);
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
        });
      } catch {
        const raw = localStorage.getItem('grimoire_' + key);
        return raw ? JSON.parse(raw) : null;
      }
    },
    async set(key, val) {
      try {
        const db = await this.open();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(val, key);
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
      } catch {
        localStorage.setItem('grimoire_' + key, JSON.stringify(val));
      }
    }
  };

  // === СТАН ДОДАТКА ===
  let state = {
    lang: 'en',
    theme: 'light',
    canvases: [],
    driveClientId: ''
  };

  let activeCanvasId = null;
  let selectedBlockId = null;
  let connectMode = false;
  let connectSource = null; // { blockId, side }
  let activeShapeDrawTool = null; // 'rect'|'ellipse'|'line'|'arrow'|null
  let selectedShapeCtx = null; // { blockId, shapeId }
  let savedSelectionRange = null;
  let logoTransparentDataUrl = null;

  // Undo / Redo стек активного полотна
  let undoStack = [];
  let redoStack = [];
  let saveTimer = null;

  // Google Drive runtime token
  let driveToken = null;

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));
  const uid = () => 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const t = (k) => (window.GRIMOIRE_I18N[state.lang] || window.GRIMOIRE_I18N.en)[k] || k;
  const nowStr = () => new Date().toLocaleString(state.lang === 'uk' ? 'uk-UA' : state.lang === 'ja' ? 'ja-JP' : state.lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
  });

  function getActiveCanvas() {
    return state.canvases.find((c) => c.id === activeCanvasId) || null;
  }

  // === ОЧИЩЕННЯ БІЛОГО ФОНУ З logo.png ===
  function loadLogoAsset() {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const d = ctx.getImageData(0, 0, c.width, c.height);
          const px = d.data;
          for (let i = 0; i < px.length; i += 4) {
            if (px[i] > 225 && px[i + 1] > 225 && px[i + 2] > 225) px[i + 3] = 0;
          }
          ctx.putImageData(d, 0, 0);
          logoTransparentDataUrl = c.toDataURL('image/png');
        } catch {
          logoTransparentDataUrl = './logo.png';
        }
        renderLogoEverywhere();
        resolve();
      };
      img.onerror = () => {
        logoTransparentDataUrl = null;
        renderLogoEverywhere();
        resolve();
      };
      img.src = './logo.png';
    });
  }

  function renderLogoEverywhere() {
    const html = logoTransparentDataUrl ? `<img src="${logoTransparentDataUrl}" alt="Grimoire">` : FALLBACK_SVG;
    $('#splash-logo-wrap').innerHTML = html;
    $('#menu-brand-logo').innerHTML = html;
    $('#tb-home').innerHTML = html;
  }

  // === СТАРТОВІ БЛОКИ НОВОГО ПОЛОТНА ===
  function buildStarterContent(key) {
    const dict = window.GRIMOIRE_I18N[state.lang] || window.GRIMOIRE_I18N.en;
    if (key === 'welcome') {
      return { title: dict.starterWelcomeTitle, html: `<p>${dict.starterWelcomeBody}</p>` };
    }
    if (key === 'desc') {
      return { title: dict.starterDescTitle, html: `<p>${dict.starterDescBody}</p>` };
    }
    if (key === 'hotkeys') {
      const rows = dict.hotkeysRows.map(([a, k]) => `<tr><td>${a}</td><td><b>${k}</b></td></tr>`).join('');
      return {
        title: dict.starterHotkeysTitle,
        html: '',
        table: {
          gridColor: '#9ca3af',
          rows: [[dict.hkAction, dict.hkKey], ...dict.hotkeysRows],
          readOnlyHeader: true
        }
      };
    }
    if (key === 'tools') {
      const keys = ['home', 'newBlock', 'shapes', 'table', 'connect', 'image', 'templates', 'paperclip', 'theme', 'locate', 'zoom', 'export'];
      const rows = keys.map((k) => [TOOL_ICONS_SVG[k], dict.toolsDesc[k]]);
      return {
        title: dict.starterToolsTitle,
        html: '',
        table: {
          gridColor: '#9ca3af',
          rows: [[dict.toolColIcon, dict.toolColDesc], ...rows],
          hasHtmlCells: true
        }
      };
    }
    return { title: 'Note', html: '' };
  }

  function createStarterBlocks() {
    const specs = [
      { key: 'welcome', x: 60, y: 90, w: 320 },
      { key: 'desc', x: 420, y: 90, w: 360 },
      { key: 'hotkeys', x: 60, y: 290, w: 350 },
      { key: 'tools', x: 440, y: 290, w: 420 }
    ];
    return specs.map((s) => {
      const c = buildStarterContent(s.key);
      return {
        id: uid(),
        starterKey: s.key,
        edited: false,
        x: s.x,
        y: s.y,
        width: s.w,
        height: 'auto',
        title: c.title,
        html: c.html,
        tables: c.table ? [{ id: uid(), ...c.table }] : [],
        images: [],
        shapes: [],
        bgColor: '',
        textColor: '',
        borderColor: '',
        borderWidth: 2,
        updatedAt: nowStr()
      };
    });
  }

  // Оновлення всіх неторканих стартових блоків при зміні мови
  function refreshUntouchedStarterBlocks() {
    state.canvases.forEach((canvas) => {
      canvas.blocks.forEach((b) => {
        if (b.starterKey && !b.edited) {
          const c = buildStarterContent(b.starterKey);
          b.title = c.title;
          b.html = c.html;
          if (c.table) {
            b.tables = [{ id: b.tables?.[0]?.id || uid(), ...c.table }];
          }
        }
      });
    });
  }

  // === МОВА І ТЕМА ===
  function applyLanguage() {
    document.documentElement.lang = state.lang;
    $('#lang-select').value = state.lang;
    $('#splash-sub').textContent = t('splashSub');
    $('#splash-ver').textContent = t('splashVer');
    $('#menu-subtitle').textContent = t('subtitle');
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    refreshUntouchedStarterBlocks();
    renderCanvasList();
    if (activeCanvasId) renderWorkspace();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = state.theme === 'dark' ? '#15171b' : '#f3f4f6';
  }

  // === АВТОЗБЕРЕЖЕННЯ ТА UNDO/REDO ===
  function persistState(immediate = false) {
    clearTimeout(saveTimer);
    if (immediate) {
      idb.set('app_state', state);
      return;
    }
    saveTimer = setTimeout(() => idb.set('app_state', state), 250);
  }

  function pushUndo() {
    const c = getActiveCanvas();
    if (!c) return;
    undoStack.push(JSON.stringify({ blocks: c.blocks, connections: c.connections }));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
  }

  function performUndo() {
    const c = getActiveCanvas();
    if (!c || !undoStack.length) return;
    redoStack.push(JSON.stringify({ blocks: c.blocks, connections: c.connections }));
    const prev = JSON.parse(undoStack.pop());
    c.blocks = prev.blocks;
    c.connections = prev.connections;
    renderWorkspace();
    persistState();
  }

  function performRedo() {
    const c = getActiveCanvas();
    if (!c || !redoStack.length) return;
    undoStack.push(JSON.stringify({ blocks: c.blocks, connections: c.connections }));
    const next = JSON.parse(redoStack.pop());
    c.blocks = next.blocks;
    c.connections = next.connections;
    renderWorkspace();
    persistState();
  }

  // === МЕНЮ ПОЛОТЕН ===
  function createCanvasObject(name) {
    const c = {
      id: uid(),
      name: name || t('untitledCanvas'),
      icon: { type: 'char', value: 'G', bg: '#3b82f6' },
      viewport: { x: 0, y: 0, zoom: 1 },
      blocks: createStarterBlocks(),
      connections: [],
      updatedAt: Date.now()
    };
    return c;
  }

  function renderCanvasIconHTML(icon) {
    if (!icon) return `<div class="canvas-icon-circle" style="background:#3b82f6;color:#fff">G</div>`;
    if (icon.type === 'image' && icon.value) {
      return `<div class="canvas-icon-circle"><img src="${icon.value}" alt=""></div>`;
    }
    if (icon.type === 'color') {
      return `<div class="canvas-icon-circle" style="background:${icon.bg || '#3b82f6'}"></div>`;
    }
    return `<div class="canvas-icon-circle" style="background:${icon.bg || '#3b82f6'};color:#fff">${(icon.value || 'G').slice(0, 2)}</div>`;
  }

  function renderCanvasList() {
    const wrap = $('#canvas-list');
    wrap.innerHTML = '';
    state.canvases.forEach((c) => {
      const card = document.createElement('div');
      card.className = 'canvas-card';
      card.innerHTML = `
        ${renderCanvasIconHTML(c.icon)}
        <div class="canvas-card-info">
          <div class="canvas-card-title"></div>
          <div class="canvas-card-meta">${c.blocks.length} ${t('blocksCount')}</div>
        </div>
        <div class="canvas-card-actions">
          <button class="icon-mini-btn" data-act="rename" title="${t('rename')}">✎</button>
          <button class="icon-mini-btn" data-act="icon" title="${t('icon')}">◉</button>
          <button class="icon-mini-btn" data-act="dup" title="${t('duplicate')}">⧉</button>
          <button class="icon-mini-btn" data-act="del" title="${t('delete')}">✕</button>
        </div>
      `;
      $('.canvas-card-title', card).textContent = c.name;
      card.addEventListener('click', (e) => {
        const btn = e.target.closest('.icon-mini-btn');
        if (!btn) { openCanvas(c.id); return; }
        e.stopPropagation();
        const act = btn.dataset.act;
        if (act === 'rename') openRenameDialog(c);
        else if (act === 'icon') openIconDialog(c);
        else if (act === 'dup') {
          const copy = JSON.parse(JSON.stringify(c));
          copy.id = uid();
          copy.name = c.name + ' (Copy)';
          state.canvases.unshift(copy);
          persistState();
          renderCanvasList();
        } else if (act === 'del') {
          state.canvases = state.canvases.filter((x) => x.id !== c.id);
          if (!state.canvases.length) state.canvases.push(createCanvasObject());
          persistState();
          renderCanvasList();
        }
      });
      wrap.appendChild(card);
    });
  }

  function showDialog(html, onBind) {
    const dlg = $('#app-dialog');
    const card = $('#dialog-card');
    card.innerHTML = html;
    dlg.classList.remove('hidden');
    onBind(card, () => dlg.classList.add('hidden'));
  }

  function openRenameDialog(canvas) {
    showDialog(`
      <h3 style="margin:0">${t('rename')}</h3>
      <input id="dlg-name" class="dialog-input" value="">
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button id="dlg-cancel" class="ui-btn">${t('delete') === 'Видалити' ? 'Скасувати' : 'Cancel'}</button>
        <button id="dlg-ok" class="ui-btn primary">OK</button>
      </div>
    `, (card, close) => {
      const inp = $('#dlg-name', card);
      inp.value = canvas.name;
      inp.focus();
      $('#dlg-cancel', card).onclick = close;
      $('#dlg-ok', card).onclick = () => {
        canvas.name = inp.value.trim() || canvas.name;
        persistState();
        renderCanvasList();
        close();
      };
    });
  }

  function openIconDialog(canvas) {
    showDialog(`
      <h3 style="margin:0">${t('icon')}</h3>
      <label>${t('icon')} (symbol/letter):</label>
      <input id="dlg-char" class="dialog-input" maxlength="2" value="${canvas.icon?.type === 'char' ? canvas.icon.value : ''}">
      <label>Background color:</label>
      <div class="palette-grid" id="dlg-pal"></div>
      <button id="dlg-img" class="ui-btn">Upload Image (JPEG/PNG)</button>
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button id="dlg-close" class="ui-btn primary">OK</button>
      </div>
    `, (card, close) => {
      const pal = $('#dlg-pal', card);
      RAINBOW_PALETTE.forEach((col) => {
        const sw = document.createElement('button');
        sw.className = 'swatch';
        sw.style.background = col;
        sw.onclick = () => {
          const ch = $('#dlg-char', card).value.trim();
          canvas.icon = ch ? { type: 'char', value: ch, bg: col } : { type: 'color', bg: col };
          persistState();
          renderCanvasList();
        };
        pal.appendChild(sw);
      });
      $('#dlg-img', card).onclick = () => {
        const inp = $('#hidden-icon-input');
        inp.onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const r = new FileReader();
          r.onload = () => {
            canvas.icon = { type: 'image', value: r.result };
            persistState();
            renderCanvasList();
            close();
          };
          r.readAsDataURL(file);
        };
        inp.click();
      };
      $('#dlg-close', card).onclick = () => {
        const ch = $('#dlg-char', card).value.trim();
        if (ch) {
          canvas.icon = { type: 'char', value: ch, bg: canvas.icon?.bg || '#3b82f6' };
          persistState();
          renderCanvasList();
        }
        close();
      };
    });
  }

  // === ВІДКРИТТЯ ТА НАВІГАЦІЯ ПОЛОТНА ===
  function openCanvas(id) {
    activeCanvasId = id;
    selectedBlockId = null;
    undoStack = [];
    redoStack = [];
    connectMode = false;
    connectSource = null;
    $('#tb-connect').classList.remove('active');
    $('#workspace-view').classList.remove('connect-mode');
    $('#menu-view').classList.add('hidden');
    $('#workspace-view').classList.remove('hidden');
    renderWorkspace();
  }

  function closeCanvasToMenu() {
    persistState(true);
    closeAllPopovers();
    activeCanvasId = null;
    $('#workspace-view').classList.add('hidden');
    $('#menu-view').classList.remove('hidden');
    renderCanvasList();
  }

  function applyViewportTransform() {
    const c = getActiveCanvas();
    if (!c) return;
    const { x, y, zoom } = c.viewport;
    $('#canvas-world').style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
    $('#tb-zoom-reset').textContent = Math.round(zoom * 100) + '%';
  }

  function zoomAt(factor, clientX, clientY) {
    const c = getActiveCanvas();
    if (!c) return;
    const oldZ = c.viewport.zoom;
    const newZ = Math.min(3, Math.max(0.2, oldZ * factor));
    const rect = $('#canvas-viewport').getBoundingClientRect();
    const cx = (clientX ?? rect.width / 2) - rect.left;
    const cy = (clientY ?? rect.height / 2) - rect.top;
    c.viewport.x = cx - (cx - c.viewport.x) * (newZ / oldZ);
    c.viewport.y = cy - (cy - c.viewport.y) * (newZ / oldZ);
    c.viewport.zoom = newZ;
    applyViewportTransform();
    persistState();
  }

  function screenToWorld(clientX, clientY) {
    const c = getActiveCanvas();
    const rect = $('#canvas-viewport').getBoundingClientRect();
    return {
      x: (clientX - rect.left - c.viewport.x) / c.viewport.zoom,
      y: (clientY - rect.top - c.viewport.y) / c.viewport.zoom
    };
  }

  // === ПАНІНГ І PINCH-ZOOM ПОЛОТНА ===
  function setupViewportInteractions() {
    const vp = $('#canvas-viewport');
    const pointers = new Map();
    let panStart = null;
    let pinchStart = null;

    vp.addEventListener('pointerdown', (e) => {
      if (e.target !== vp && e.target !== $('#canvas-world') && e.target !== $('#connections-layer')) return;
      closeAllPopovers();
      $('#richtext-bar').classList.add('hidden');
      if (selectedBlockId) {
        selectedBlockId = null;
        $$('.g-block.selected').forEach((b) => b.classList.remove('selected'));
      }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      vp.setPointerCapture(e.pointerId);

      const c = getActiveCanvas();
      if (!c) return;
      if (pointers.size === 1) {
        panStart = { px: e.clientX, py: e.clientY, vx: c.viewport.x, vy: c.viewport.y };
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStart = { dist, zoom: c.viewport.zoom, mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2 };
      }
    });

    vp.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const c = getActiveCanvas();
      if (!c) return;

      if (pointers.size === 1 && panStart) {
        c.viewport.x = panStart.vx + (e.clientX - panStart.px);
        c.viewport.y = panStart.vy + (e.clientY - panStart.py);
        applyViewportTransform();
      } else if (pointers.size === 2 && pinchStart) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const factor = dist / (pinchStart.dist || 1);
        const newZ = Math.min(3, Math.max(0.2, pinchStart.zoom * factor));
        const ratio = newZ / c.viewport.zoom;
        const rect = vp.getBoundingClientRect();
        const cx = pinchStart.mx - rect.left;
        const cy = pinchStart.my - rect.top;
        c.viewport.x = cx - (cx - c.viewport.x) * ratio;
        c.viewport.y = cy - (cy - c.viewport.y) * ratio;
        c.viewport.zoom = newZ;
        applyViewportTransform();
      }
    });

    const endPtr = (e) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStart = null;
      if (pointers.size === 0) {
        panStart = null;
        persistState();
      }
    };
    vp.addEventListener('pointerup', endPtr);
    vp.addEventListener('pointercancel', endPtr);

    vp.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomAt(e.deltaY < 0 ? 1.1 : 0.9, e.clientX, e.clientY);
    }, { passive: false });
  }

  // === РЕНДЕР ПОЛОТНА, БЛОКІВ, ВМІСТУ ТА ЗВ'ЯЗКІВ ===
  function renderWorkspace() {
    const c = getActiveCanvas();
    if (!c) return;
    applyViewportTransform();
    const layer = $('#blocks-layer');
    layer.innerHTML = '';
    c.blocks.forEach((b) => layer.appendChild(createBlockElement(b)));
    renderConnections();
  }

  function markBlockEdited(b, el) {
    b.edited = true;
    b.updatedAt = nowStr();
    if (el) {
      const ts = $('.g-block-timestamp', el);
      if (ts) ts.textContent = b.updatedAt;
    }
  }

  function createBlockElement(b) {
    const el = document.createElement('div');
    el.className = 'g-block' + (b.id === selectedBlockId ? ' selected' : '');
    el.dataset.id = b.id;
    el.style.left = b.x + 'px';
    el.style.top = b.y + 'px';
    el.style.width = b.width === 'auto' ? 'auto' : b.width + 'px';
    el.style.height = b.height === 'auto' ? 'auto' : b.height + 'px';
    if (b.width === 'auto') el.style.maxWidth = '560px';
    if (b.bgColor) el.style.background = b.bgColor;
    if (b.textColor) el.style.color = b.textColor;
    el.style.setProperty('--b-width', (b.borderWidth ?? 2) + 'px');
    if (b.borderColor) el.style.setProperty('--b-color', b.borderColor);

    const headerColor = b.textColor || '';
    el.innerHTML = `
      <div class="g-block-header" style="${headerColor ? 'color:' + headerColor : ''}">
        <div class="g-drag-handle" title="Move"><span></span><span></span></div>
        <div class="g-block-title" contenteditable="true"></div>
        <div class="g-header-actions">
          <button class="g-header-btn" data-act="settings" title="Settings">⋮</button>
        </div>
      </div>
      <div class="g-block-body">
        <div class="g-rich-content" contenteditable="true"></div>
      </div>
      <div class="g-block-timestamp" style="${headerColor ? 'color:' + headerColor : ''}">${b.updatedAt || ''}</div>
      ${['n','s','w','e','nw','ne','sw','se'].map((d) => `<div class="resize-handle rh-${d}" data-dir="${d}"></div>`).join('')}
      ${['top','right','bottom','left'].map((s) => `<div class="conn-anchor ${s}" data-side="${s}">+</div>`).join('')}
    `;

    const titleEl = $('.g-block-title', el);
    titleEl.textContent = b.title || '';
    const richEl = $('.g-rich-content', el);
    richEl.innerHTML = b.html || '';

    const bodyEl = $('.g-block-body', el);

    // Зображення в блоці
    (b.images || []).forEach((imgObj) => bodyEl.appendChild(createImageElement(b, imgObj, el)));

    // Таблиці в блоці
    (b.tables || []).forEach((tbl) => bodyEl.appendChild(createTableElement(b, tbl, el)));

    // Фігури всередині блока
    if ((b.shapes && b.shapes.length) || activeShapeDrawTool) {
      bodyEl.appendChild(createShapesCanvasElement(b, el));
    }

    // Вибір блока
    el.addEventListener('pointerdown', () => {
      if (selectedBlockId !== b.id) {
        selectedBlockId = b.id;
        $$('.g-block.selected').forEach((x) => x.classList.remove('selected'));
        el.classList.add('selected');
      }
    });

    // Редагування заголовка
    titleEl.addEventListener('input', () => {
      b.title = titleEl.textContent;
      markBlockEdited(b, el);
      persistState();
    });

    // Редагування тексту + збереження виділення + клік по скріпках
    richEl.addEventListener('focus', () => $('#richtext-bar').classList.remove('hidden'));
    richEl.addEventListener('input', () => {
      b.html = richEl.innerHTML;
      markBlockEdited(b, el);
      persistState();
    });
    richEl.addEventListener('click', (e) => {
      const link = e.target.closest('a.block-link');
      if (link && link.dataset.targetBlock) {
        e.preventDefault();
        focusCameraOnBlock(link.dataset.targetBlock);
      }
    });

    // Кнопка ⋮ налаштувань
    $('[data-act="settings"]', el).addEventListener('click', (e) => {
      e.stopPropagation();
      openBlockSettingsPopover(b, e.currentTarget);
    });

    // Перетягування за ручку з двох ліній
    setupBlockDrag(b, el);

    // Розтягування з 8 сторін/кутів
    setupBlockResize(b, el);

    // Точки '+' для зв'язків
    $$('.conn-anchor', el).forEach((anc) => {
      anc.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAnchorClick(b.id, anc.dataset.side, anc);
      });
    });

    return el;
  }

  function setupBlockDrag(b, el) {
    const handle = $('.g-drag-handle', el);
    handle.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      pushUndo();
      handle.setPointerCapture(e.pointerId);
      const c = getActiveCanvas();
      const start = { px: e.clientX, py: e.clientY, bx: b.x, by: b.y };

      const onMove = (ev) => {
        b.x = start.bx + (ev.clientX - start.px) / c.viewport.zoom;
        b.y = start.by + (ev.clientY - start.py) / c.viewport.zoom;
        el.style.left = b.x + 'px';
        el.style.top = b.y + 'px';
        renderConnections();
      };
      const onUp = () => {
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onUp);
        persistState();
      };
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onUp);
    });
  }

  function setupBlockResize(b, el) {
    $$('.resize-handle', el).forEach((rh) => {
      rh.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        pushUndo();
        rh.setPointerCapture(e.pointerId);
        const dir = rh.dataset.dir;
        const c = getActiveCanvas();
        const rect = el.getBoundingClientRect();
        const startW = rect.width / c.viewport.zoom;
        const startH = rect.height / c.viewport.zoom;
        const start = { px: e.clientX, py: e.clientY, x: b.x, y: b.y, w: startW, h: startH };

        const onMove = (ev) => {
          const dx = (ev.clientX - start.px) / c.viewport.zoom;
          const dy = (ev.clientY - start.py) / c.viewport.zoom;
          if (dir.includes('e')) {
            b.width = Math.max(160, start.w + dx);
            el.style.width = b.width + 'px';
          }
          if (dir.includes('w')) {
            const nw = Math.max(160, start.w - dx);
            b.x = start.x + (start.w - nw);
            b.width = nw;
            el.style.left = b.x + 'px';
            el.style.width = b.width + 'px';
          }
          if (dir.includes('s')) {
            b.height = Math.max(90, start.h + dy);
            el.style.height = b.height + 'px';
          }
          if (dir.includes('n')) {
            const nh = Math.max(90, start.h - dy);
            b.y = start.y + (start.h - nh);
            b.height = nh;
            el.style.top = b.y + 'px';
            el.style.height = b.height + 'px';
          }
          renderConnections();
        };
        const onUp = () => {
          rh.removeEventListener('pointermove', onMove);
          rh.removeEventListener('pointerup', onUp);
          persistState();
        };
        rh.addEventListener('pointermove', onMove);
        rh.addEventListener('pointerup', onUp);
      });
    });
  }

  // === ЗОБРАЖЕННЯ ВСЕРЕДИНІ БЛОКА ===
  function createImageElement(b, imgObj, blockEl) {
    const wrap = document.createElement('div');
    wrap.className = 'g-img-wrap';
    wrap.style.width = (imgObj.width || 240) + 'px';
    wrap.style.height = imgObj.height ? imgObj.height + 'px' : 'auto';
    wrap.style.borderRadius = (imgObj.radius || 0) + 'px';
    wrap.style.overflow = 'hidden';
    wrap.style.border = `${imgObj.borderWidth || 0}px solid ${imgObj.borderColor || '#3b82f6'}`;
    wrap.innerHTML = `<img src="${imgObj.src}" style="object-fit:${imgObj.fit || 'contain'}" alt="">`;

    wrap.addEventListener('click', (e) => {
      e.stopPropagation();
      openImageSettingsPopover(b, imgObj, wrap, blockEl);
    });
    return wrap;
  }

  function openImageSettingsPopover(b, imgObj, wrap, blockEl) {
    closeAllPopovers();
    const pop = $('#image-settings-popover');
    const r = wrap.getBoundingClientRect();
    pop.innerHTML = `
      <b>Image Settings</b>
      <div class="pop-row"><span>Width</span><input type="range" id="im-w" min="60" max="600" value="${imgObj.width || 240}"></div>
      <div class="pop-row"><span>Height (0=auto)</span><input type="range" id="im-h" min="0" max="500" value="${imgObj.height || 0}"></div>
      <div class="pop-row"><span>Radius</span><input type="range" id="im-r" min="0" max="60" value="${imgObj.radius || 0}"></div>
      <div class="pop-row"><span>Border</span><input type="range" id="im-b" min="0" max="14" value="${imgObj.borderWidth || 0}"></div>
      <div class="pop-row"><span>Border color</span><input type="color" id="im-bc" value="${imgObj.borderColor || '#3b82f6'}"></div>
      <div class="pop-row"><span>Fit</span>
        <select id="im-fit" class="rt-select">
          <option value="contain" ${imgObj.fit === 'contain' ? 'selected' : ''}>Contain</option>
          <option value="cover" ${imgObj.fit === 'cover' ? 'selected' : ''}>Cover</option>
          <option value="fill" ${imgObj.fit === 'fill' ? 'selected' : ''}>Stretch (Fill)</option>
        </select>
      </div>
      <button id="im-del" class="ui-btn small">Delete Image</button>
    `;
    positionPopover(pop, r.right + 8, r.top);
    const sync = () => {
      imgObj.width = +$('#im-w', pop).value;
      imgObj.height = +$('#im-h', pop).value;
      imgObj.radius = +$('#im-r', pop).value;
      imgObj.borderWidth = +$('#im-b', pop).value;
      imgObj.borderColor = $('#im-bc', pop).value;
      imgObj.fit = $('#im-fit', pop).value;
      wrap.style.width = imgObj.width + 'px';
      wrap.style.height = imgObj.height ? imgObj.height + 'px' : 'auto';
      wrap.style.borderRadius = imgObj.radius + 'px';
      wrap.style.border = `${imgObj.borderWidth}px solid ${imgObj.borderColor}`;
      $('img', wrap).style.objectFit = imgObj.fit;
      markBlockEdited(b, blockEl);
      persistState();
    };
    $$('input, select', pop).forEach((el) => el.addEventListener('input', sync));
    $('#im-del', pop).onclick = () => {
      pushUndo();
      b.images = b.images.filter((x) => x.id !== imgObj.id);
      closeAllPopovers();
      renderWorkspace();
      persistState();
    };
  }

  // === ТАБЛИЦІ ВСЕРЕДИНІ БЛОКА ===
  function createTableElement(b, tbl, blockEl) {
    const wrap = document.createElement('div');
    wrap.className = 'g-table-wrap';
    const table = document.createElement('table');
    table.className = 'g-table';
    table.style.setProperty('--grid-color', tbl.gridColor || '#9ca3af');

    tbl.rows.forEach((row, ri) => {
      const tr = document.createElement('tr');
      row.forEach((cellVal, ci) => {
        const cell = document.createElement(ri === 0 ? 'th' : 'td');
        cell.contentEditable = !tbl.hasHtmlCells;
        if (tbl.hasHtmlCells) cell.innerHTML = cellVal;
        else cell.textContent = cellVal;
        cell.addEventListener('input', () => {
          tbl.rows[ri][ci] = cell.textContent;
          markBlockEdited(b, blockEl);
          persistState();
        });
        cell.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          openTableSettingsPopover(b, tbl, table, cell);
        });
        tr.appendChild(cell);
      });
      table.appendChild(tr);
    });

    if (!tbl.readOnlyHeader && !tbl.hasHtmlCells) {
      const miniBar = document.createElement('div');
      miniBar.style.cssText = 'display:flex;gap:4px;margin-top:4px;';
      miniBar.innerHTML = `<button class="ui-btn small" style="height:24px;font-size:11px">⚙ Table</button>`;
      miniBar.firstChild.onclick = (e) => openTableSettingsPopover(b, tbl, table, e.currentTarget);
      wrap.appendChild(table);
      wrap.appendChild(miniBar);
    } else {
      wrap.appendChild(table);
    }
    return wrap;
  }

  function openTableSettingsPopover(b, tbl, tableEl, anchorEl) {
    closeAllPopovers();
    const pop = $('#table-settings-popover');
    const r = anchorEl.getBoundingClientRect();
    pop.innerHTML = `
      <b>Table Settings</b>
      <div class="pop-row"><span>Grid color</span><input type="color" id="tbl-col" value="${tbl.gridColor || '#9ca3af'}"></div>
      <div class="pop-row">
        <button id="tbl-add-r" class="ui-btn small">+ Row</button>
        <button id="tbl-add-c" class="ui-btn small">+ Col</button>
      </div>
      <button id="tbl-del" class="ui-btn small">Delete Table</button>
    `;
    positionPopover(pop, r.left, r.bottom + 6);
    $('#tbl-col', pop).oninput = (e) => {
      tbl.gridColor = e.target.value;
      tableEl.style.setProperty('--grid-color', tbl.gridColor);
      persistState();
    };
    $('#tbl-add-r', pop).onclick = () => {
      tbl.rows.push(new Array(tbl.rows[0].length).fill(''));
      renderWorkspace();
      persistState();
    };
    $('#tbl-add-c', pop).onclick = () => {
      tbl.rows.forEach((row) => row.push(''));
      renderWorkspace();
      persistState();
    };
    $('#tbl-del', pop).onclick = () => {
      pushUndo();
      b.tables = b.tables.filter((x) => x.id !== tbl.id);
      closeAllPopovers();
      renderWorkspace();
      persistState();
    };
  }

  // === ФІГУРИ ТА ЛІНІЇ ВСЕРЕДИНІ БЛОКА ===
  function createShapesCanvasElement(b, blockEl) {
    const area = document.createElement('div');
    area.className = 'g-shapes-canvas' + (activeShapeDrawTool ? ' drawing-active' : '');
    const maxBottom = Math.max(120, ...(b.shapes || []).map((s) => s.y + s.h + 16));
    area.style.minHeight = maxBottom + 'px';

    (b.shapes || []).forEach((sh) => {
      const node = document.createElement('div');
      node.className = 'g-inner-shape' + (selectedShapeCtx?.shapeId === sh.id ? ' selected' : '');
      node.style.left = sh.x + 'px';
      node.style.top = sh.y + 'px';
      node.style.width = sh.w + 'px';
      node.style.height = sh.h + 'px';

      const stroke = sh.borderColor || '#3b82f6';
      const fill = sh.fillColor || 'rgba(59,130,246,0.15)';
      const sw = sh.borderWidth ?? 2;

      if (sh.type === 'rect') {
        node.innerHTML = `<svg width="100%" height="100%"><rect x="${sw/2}" y="${sw/2}" width="${Math.max(1, sh.w-sw)}" height="${Math.max(1, sh.h-sw)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/></svg>`;
      } else if (sh.type === 'ellipse') {
        node.innerHTML = `<svg width="100%" height="100%"><ellipse cx="${sh.w/2}" cy="${sh.h/2}" rx="${Math.max(1, sh.w/2-sw)}" ry="${Math.max(1, sh.h/2-sw)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/></svg>`;
      } else {
        const marker = sh.type === 'arrow' ? `marker-end="url(#sh-arr-${sh.id})"` : '';
        node.innerHTML = `<svg width="100%" height="100%" overflow="visible">
          <defs><marker id="sh-arr-${sh.id}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="${stroke}"/></marker></defs>
          <line x1="2" y1="${sh.h/2}" x2="${Math.max(4, sh.w-4)}" y2="${sh.h/2}" stroke="${stroke}" stroke-width="${sw}" ${marker}/>
        </svg>`;
      }

      // 8 ручок фігури
      ['nw','n','ne','e','se','s','sw','w'].forEach((dir) => {
        const h = document.createElement('div');
        h.className = 'shape-handle';
        const pos = { nw:'top:-5px;left:-5px', n:'top:-5px;left:calc(50% - 5px)', ne:'top:-5px;right:-5px', e:'top:calc(50% - 5px);right:-5px', se:'bottom:-5px;right:-5px', s:'bottom:-5px;left:calc(50% - 5px)', sw:'bottom:-5px;left:-5px', w:'top:calc(50% - 5px);left:-5px' };
        h.style.cssText = pos[dir];
        h.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          h.setPointerCapture(e.pointerId);
          const st = { px: e.clientX, py: e.clientY, x: sh.x, y: sh.y, w: sh.w, h: sh.h };
          const mv = (ev) => {
            const dx = ev.clientX - st.px, dy = ev.clientY - st.py;
            if (dir.includes('e')) sh.w = Math.max(20, st.w + dx);
            if (dir.includes('s')) sh.h = Math.max(16, st.h + dy);
            if (dir.includes('w')) { sh.w = Math.max(20, st.w - dx); sh.x = st.x + (st.w - sh.w); }
            if (dir.includes('n')) { sh.h = Math.max(16, st.h - dy); sh.y = st.y + (st.h - sh.h); }
            node.style.left = sh.x + 'px'; node.style.top = sh.y + 'px';
            node.style.width = sh.w + 'px'; node.style.height = sh.h + 'px';
          };
          const up = () => {
            h.removeEventListener('pointermove', mv);
            h.removeEventListener('pointerup', up);
            markBlockEdited(b, blockEl);
            renderWorkspace();
            persistState();
          };
          h.addEventListener('pointermove', mv);
          h.addEventListener('pointerup', up);
        });
        node.appendChild(h);
      });

      node.addEventListener('pointerdown', (e) => {
        if (e.target.classList.contains('shape-handle')) return;
        e.stopPropagation();
        selectedShapeCtx = { blockId: b.id, shapeId: sh.id };
        $$('.g-inner-shape.selected').forEach((x) => x.classList.remove('selected'));
        node.classList.add('selected');
        const st = { px: e.clientX, py: e.clientY, x: sh.x, y: sh.y };
        node.setPointerCapture(e.pointerId);
        const mv = (ev) => {
          sh.x = Math.max(0, st.x + ev.clientX - st.px);
          sh.y = Math.max(0, st.y + ev.clientY - st.py);
          node.style.left = sh.x + 'px'; node.style.top = sh.y + 'px';
        };
        const up = () => {
          node.removeEventListener('pointermove', mv);
          node.removeEventListener('pointerup', up);
          persistState();
        };
        node.addEventListener('pointermove', mv);
        node.addEventListener('pointerup', up);
      });

      node.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        openShapeSettingsPopover(b, sh, node);
      });

      area.appendChild(node);
    });

    // Малювання нової фігури drag-ом всередині блока
    area.addEventListener('pointerdown', (e) => {
      if (!activeShapeDrawTool) return;
      e.stopPropagation();
      const rect = area.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const newSh = {
        id: uid(),
        type: activeShapeDrawTool,
        x: sx, y: sy, w: 60, h: 40,
        borderColor: '#3b82f6',
        fillColor: 'rgba(59,130,246,0.18)',
        borderWidth: 2
      };
      b.shapes = b.shapes || [];
      pushUndo();
      b.shapes.push(newSh);
      area.setPointerCapture(e.pointerId);
      const mv = (ev) => {
        const cx = ev.clientX - rect.left;
        const cy = ev.clientY - rect.top;
        newSh.x = Math.min(sx, cx);
        newSh.y = Math.min(sy, cy);
        newSh.w = Math.max(24, Math.abs(cx - sx));
        newSh.h = Math.max(20, Math.abs(cy - sy));
      };
      const up = () => {
        area.removeEventListener('pointermove', mv);
        area.removeEventListener('pointerup', up);
        activeShapeDrawTool = null;
        $('#tb-shapes').classList.remove('active');
        selectedShapeCtx = { blockId: b.id, shapeId: newSh.id };
        markBlockEdited(b, blockEl);
        renderWorkspace();
        persistState();
      };
      area.addEventListener('pointermove', mv);
      area.addEventListener('pointerup', up);
    });

    return area;
  }

  function openShapeSettingsPopover(b, sh, node) {
    closeAllPopovers();
    const pop = $('#shape-settings-popover');
    const r = node.getBoundingClientRect();
    pop.innerHTML = `
      <b>Shape Settings</b>
      <div class="pop-row"><span>Border</span><input type="color" id="sh-bc" value="${sh.borderColor || '#3b82f6'}"></div>
      <div class="pop-row"><span>Fill</span><input type="color" id="sh-fc" value="#3b82f6"></div>
      <div class="pop-row"><span>Thickness</span><input type="range" id="sh-bw" min="1" max="12" value="${sh.borderWidth ?? 2}"></div>
      <button id="sh-del" class="ui-btn small">Delete Shape</button>
    `;
    positionPopover(pop, r.right + 8, r.top);
    $('#sh-bc', pop).oninput = (e) => { sh.borderColor = e.target.value; renderWorkspace(); persistState(); };
    $('#sh-fc', pop).oninput = (e) => { sh.fillColor = e.target.value + '44'; renderWorkspace(); persistState(); };
    $('#sh-bw', pop).oninput = (e) => { sh.borderWidth = +e.target.value; renderWorkspace(); persistState(); };
    $('#sh-del', pop).onclick = () => {
      pushUndo();
      b.shapes = b.shapes.filter((x) => x.id !== sh.id);
      closeAllPopovers();
      renderWorkspace();
      persistState();
    };
  }

  // === НАЛАШТУВАННЯ БЛОКА (ТІЛЬКИ ЧЕРЕЗ ⋮) ===
  function openBlockSettingsPopover(b, anchorBtn) {
    closeAllPopovers();
    const pop = $('#block-settings-popover');
    const r = anchorBtn.getBoundingClientRect();

    const makeSwatches = (prop) => RAINBOW_PALETTE.map((col) =>
      `<button class="swatch ${(b[prop] === col) ? 'active' : ''}" data-prop="${prop}" data-col="${col}" style="background:${col}"></button>`
    ).join('');

    pop.innerHTML = `
      <b>Block Settings</b>
      <div class="pop-row">
        <span>Width: ${b.width === 'auto' ? 'Free' : 'Fixed'}</span>
        <button id="bs-toggle-w" class="ui-btn small">${b.width === 'auto' ? 'Fix' : 'Free'}</button>
      </div>
      <div class="pop-row">
        <span>Height: ${b.height === 'auto' ? 'Free' : 'Fixed'}</span>
        <button id="bs-toggle-h" class="ui-btn small">${b.height === 'auto' ? 'Fix' : 'Free'}</button>
      </div>
      <div class="pop-row">
        <span>Border width (${b.borderWidth ?? 2}px)</span>
        <input type="range" id="bs-bw" min="0" max="20" value="${b.borderWidth ?? 2}">
      </div>
      <div><small>Border color:</small><div class="palette-grid">${makeSwatches('borderColor')}</div></div>
      <div><small>Block background:</small><div class="palette-grid">${makeSwatches('bgColor')}</div></div>
      <div><small>Title & text color:</small><div class="palette-grid">${makeSwatches('textColor')}</div></div>
      <button id="bs-del" class="ui-btn small">${t('delete')}</button>
    `;

    positionPopover(pop, r.right + 8, r.top);

    const blockEl = $(`.g-block[data-id="${b.id}"]`);
    $('#bs-toggle-w', pop).onclick = () => {
      b.width = b.width === 'auto' ? Math.round(blockEl.getBoundingClientRect().width / getActiveCanvas().viewport.zoom) : 'auto';
      renderWorkspace(); openBlockSettingsPopover(b, $(`.g-block[data-id="${b.id}"] [data-act="settings"]`)); persistState();
    };
    $('#bs-toggle-h', pop).onclick = () => {
      b.height = b.height === 'auto' ? Math.round(blockEl.getBoundingClientRect().height / getActiveCanvas().viewport.zoom) : 'auto';
      renderWorkspace(); openBlockSettingsPopover(b, $(`.g-block[data-id="${b.id}"] [data-act="settings"]`)); persistState();
    };
    $('#bs-bw', pop).oninput = (e) => {
      b.borderWidth = +e.target.value;
      blockEl.style.setProperty('--b-width', b.borderWidth + 'px');
      persistState();
    };
    $$('.swatch', pop).forEach((sw) => {
      sw.onclick = () => {
        b[sw.dataset.prop] = sw.dataset.col;
        renderWorkspace();
        openBlockSettingsPopover(b, $(`.g-block[data-id="${b.id}"] [data-act="settings"]`));
        persistState();
      };
    });
    $('#bs-del', pop).onclick = () => {
      pushUndo();
      const c = getActiveCanvas();
      c.blocks = c.blocks.filter((x) => x.id !== b.id);
      c.connections = c.connections.filter((cn) => cn.from.blockId !== b.id && cn.to.blockId !== b.id);
      closeAllPopovers();
      renderWorkspace();
      persistState();
    };
  }

  // === ЗВ'ЯЗКИ МІЖ БЛОКАМИ ===
  function handleAnchorClick(blockId, side, anchorEl) {
    if (!connectMode) return;
    if (!connectSource) {
      connectSource = { blockId, side };
      $$('.conn-anchor.active-source').forEach((a) => a.classList.remove('active-source'));
      anchorEl.classList.add('active-source');
      return;
    }
    if (connectSource.blockId === blockId && connectSource.side === side) {
      connectSource = null;
      anchorEl.classList.remove('active-source');
      return;
    }
    pushUndo();
    const c = getActiveCanvas();
    c.connections.push({
      id: uid(),
      from: connectSource,
      to: { blockId, side },
      curved: true,
      style: 'solid',
      thickness: 2,
      arrow: true,
      color: '#3b82f6',
      label: '',
      bendOffset: { x: 0, y: 0 }
    });
    connectSource = null;
    $$('.conn-anchor.active-source').forEach((a) => a.classList.remove('active-source'));
    renderConnections();
    persistState();
  }

  function getAnchorWorldPoint(blockId, side) {
    const c = getActiveCanvas();
    const b = c.blocks.find((x) => x.id === blockId);
    const el = $(`.g-block[data-id="${blockId}"]`);
    if (!b || !el) return null;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (side === 'top') return { x: b.x + w / 2, y: b.y };
    if (side === 'bottom') return { x: b.x + w / 2, y: b.y + h };
    if (side === 'left') return { x: b.x, y: b.y + h / 2 };
    return { x: b.x + w, y: b.y + h / 2 };
  }

  function renderConnections() {
    const svg = $('#connections-layer');
    const c = getActiveCanvas();
    if (!c) return;
    const OFFSET = 20000;
    let defs = '<defs>';
    let body = '';

    c.connections.forEach((cn) => {
      const p1 = getAnchorWorldPoint(cn.from.blockId, cn.from.side);
      const p2 = getAnchorWorldPoint(cn.to.blockId, cn.to.side);
      if (!p1 || !p2) return;
      const x1 = p1.x + OFFSET, y1 = p1.y + OFFSET;
      const x2 = p2.x + OFFSET, y2 = p2.y + OFFSET;
      const col = cn.color || '#3b82f6';
      defs += `<marker id="arr-${cn.id}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="${col}"/></marker>`;

      const mx = (x1 + x2) / 2 + (cn.bendOffset?.x || 0);
      const my = (y1 + y2) / 2 + (cn.bendOffset?.y || 0);
      const d = cn.curved ? `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}` : `M ${x1} ${y1} L ${x2} ${y2}`;
      const dash = cn.style === 'dashed' ? '8,6' : cn.style === 'dotted' ? '2,5' : '';
      const markerAttr = cn.arrow ? `marker-end="url(#arr-${cn.id})"` : '';

      body += `
        <g data-conn-id="${cn.id}">
          <path d="${d}" fill="none" stroke="transparent" stroke-width="16" class="conn-hit"/>
          <path d="${d}" fill="none" stroke="${col}" stroke-width="${cn.thickness || 2}" ${dash ? `stroke-dasharray="${dash}"` : ''} ${markerAttr}/>
          ${cn.label ? `<g class="conn-label-g" transform="translate(${mx},${my})">
            <rect x="-40" y="-12" width="80" height="22" rx="6" fill="var(--bg-surface)" stroke="${col}" stroke-width="1"/>
            <text x="0" y="3" text-anchor="middle" font-size="11" fill="var(--text-main)">${cn.label}</text>
          </g>` : ''}
        </g>
      `;
    });

    svg.innerHTML = defs + '</defs>' + body;

    $$('[data-conn-id]', svg).forEach((g) => {
      const cn = c.connections.find((x) => x.id === g.dataset.connId);
      if (!cn) return;
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        openConnSettingsPopover(cn, e.clientX, e.clientY);
      });
      g.addEventListener('pointerdown', (e) => {
        if (!cn.curved) return;
        e.stopPropagation();
        const st = { px: e.clientX, py: e.clientY, ox: cn.bendOffset?.x || 0, oy: cn.bendOffset?.y || 0 };
        const mv = (ev) => {
          cn.bendOffset = {
            x: st.ox + (ev.clientX - st.px) / c.viewport.zoom,
            y: st.oy + (ev.clientY - st.py) / c.viewport.zoom
          };
          renderConnections();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv);
          window.removeEventListener('pointerup', up);
          persistState();
        };
        window.addEventListener('pointermove', mv);
        window.addEventListener('pointerup', up);
      });
    });
  }

  function openConnSettingsPopover(cn, cx, cy) {
    closeAllPopovers();
    const pop = $('#conn-settings-popover');
    pop.innerHTML = `
      <b>Connection</b>
      <div class="pop-row"><span>Label</span><input id="cn-lbl" class="dialog-input" style="width:140px;height:28px" value="${cn.label || ''}"></div>
      <div class="pop-row"><span>Curve</span>
        <select id="cn-curv" class="rt-select">
          <option value="1" ${cn.curved ? 'selected' : ''}>Flexible curve</option>
          <option value="0" ${!cn.curved ? 'selected' : ''}>Straight fixed</option>
        </select>
      </div>
      <div class="pop-row"><span>Style</span>
        <select id="cn-sty" class="rt-select">
          <option value="solid" ${cn.style === 'solid' ? 'selected' : ''}>Solid</option>
          <option value="dashed" ${cn.style === 'dashed' ? 'selected' : ''}>Dashed</option>
          <option value="dotted" ${cn.style === 'dotted' ? 'selected' : ''}>Dotted</option>
        </select>
      </div>
      <div class="pop-row"><span>Thickness</span><input type="range" id="cn-th" min="1" max="10" value="${cn.thickness || 2}"></div>
      <div class="pop-row"><span>Arrow</span><input type="checkbox" id="cn-arr" ${cn.arrow ? 'checked' : ''}></div>
      <div class="pop-row"><span>Color</span><input type="color" id="cn-col" value="${cn.color || '#3b82f6'}"></div>
      <button id="cn-del" class="ui-btn small">Delete Connection</button>
    `;
    positionPopover(pop, cx + 10, cy + 10);
    const upd = () => {
      cn.label = $('#cn-lbl', pop).value;
      cn.curved = $('#cn-curv', pop).value === '1';
      cn.style = $('#cn-sty', pop).value;
      cn.thickness = +$('#cn-th', pop).value;
      cn.arrow = $('#cn-arr', pop).checked;
      cn.color = $('#cn-col', pop).value;
      renderConnections();
      persistState();
    };
    $$('input, select', pop).forEach((el) => el.addEventListener('input', upd));
    $('#cn-del', pop).onclick = () => {
      pushUndo();
      const c = getActiveCanvas();
      c.connections = c.connections.filter((x) => x.id !== cn.id);
      closeAllPopovers();
      renderConnections();
      persistState();
    };
  }

  // === СКРІПКА (ПОСИЛАННЯ ТЕКСТУ НА БЛОК) ===
  function openPaperclipPopover() {
    const c = getActiveCanvas();
    if (!c || !savedSelectionRange || savedSelectionRange.collapsed) {
      alert('Select some text inside a block first.');
      return;
    }
    closeAllPopovers();
    const pop = $('#paperclip-popover');
    const r = $('#tb-paperclip').getBoundingClientRect();
    pop.innerHTML = `<b>Link selection to block:</b>` + c.blocks.map((b) =>
      `<button class="pop-item" data-target="${b.id}">📎 ${b.title || 'Untitled'}</button>`
    ).join('');
    positionPopover(pop, r.left, r.bottom + 8);
    $$('.pop-item', pop).forEach((btn) => {
      btn.onclick = () => {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(savedSelectionRange);
        const a = document.createElement('a');
        a.className = 'block-link';
        a.dataset.targetBlock = btn.dataset.target;
        a.textContent = '📎 ' + savedSelectionRange.toString();
        savedSelectionRange.deleteContents();
        savedSelectionRange.insertNode(a);
        const rich = a.closest('.g-rich-content');
        const blockEl = a.closest('.g-block');
        if (rich && blockEl) {
          const blk = c.blocks.find((x) => x.id === blockEl.dataset.id);
          if (blk) { blk.html = rich.innerHTML; markBlockEdited(blk, blockEl); persistState(); }
        }
        closeAllPopovers();
      };
    });
  }

  function focusCameraOnBlock(blockId) {
    const c = getActiveCanvas();
    const b = c?.blocks.find((x) => x.id === blockId);
    if (!b) return;
    const vp = $('#canvas-viewport').getBoundingClientRect();
    c.viewport.x = vp.width / 2 - (b.x + 160) * c.viewport.zoom;
    c.viewport.y = vp.height / 2 - (b.y + 80) * c.viewport.zoom;
    selectedBlockId = b.id;
    renderWorkspace();
    persistState();
  }

  // === ЕКСПОРТ PNG / PDF ===
  function openExportPopover() {
    closeAllPopovers();
    const pop = $('#export-popover');
    const r = $('#tb-export').getBoundingClientRect();
    pop.innerHTML = `
      <b>Export</b>
      <button class="pop-item" id="exp-all-png">Canvas → PNG</button>
      <button class="pop-item" id="exp-all-pdf">Canvas → PDF</button>
      ${selectedBlockId ? `
        <button class="pop-item" id="exp-blk-png">Selected Block → PNG</button>
        <button class="pop-item" id="exp-blk-pdf">Selected Block → PDF</button>
      ` : ''}
    `;
    positionPopover(pop, r.right - 220, r.bottom + 8);
    $('#exp-all-png', pop).onclick = () => runExport(false, 'png');
    $('#exp-all-pdf', pop).onclick = () => runExport(false, 'pdf');
    if (selectedBlockId) {
      $('#exp-blk-png', pop).onclick = () => runExport(true, 'png');
      $('#exp-blk-pdf', pop).onclick = () => runExport(true, 'pdf');
    }
  }

  async function runExport(singleBlock, type) {
    closeAllPopovers();
    const target = singleBlock && selectedBlockId ? $(`.g-block[data-id="${selectedBlockId}"]`) : $('#canvas-viewport');
    if (!target) return;
    if (typeof window.html2canvas === 'function') {
      const canvasImg = await window.html2canvas(target, { backgroundColor: state.theme === 'dark' ? '#15171b' : '#f3f4f6', scale: 2 });
      const dataUrl = canvasImg.toDataURL('image/png');
      if (type === 'png') {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `grimoire-${Date.now()}.png`;
        a.click();
      } else if (window.jspdf?.jsPDF) {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ orientation: canvasImg.width > canvasImg.height ? 'l' : 'p', unit: 'px', format: [canvasImg.width, canvasImg.height] });
        pdf.addImage(dataUrl, 'PNG', 0, 0, canvasImg.width, canvasImg.height);
        pdf.save(`grimoire-${Date.now()}.pdf`);
      } else {
        window.print();
      }
    } else if (type === 'pdf') {
      window.print();
    } else {
      alert('PNG export requires html2canvas (cached after first online launch).');
    }
  }

  // === GOOGLE DRIVE (ОAUTH + BEST-EFFORT SYNC) ===
  function openDriveDialog() {
    showDialog(`
      <h3 style="margin:0">Google Drive Sync</h3>
      <small>Enter OAuth 2.0 Client ID (Web) to connect your Drive folder <b>Grimoire_Canvases</b>:</small>
      <input id="gd-cid" class="dialog-input" placeholder="xxxx.apps.googleusercontent.com" value="${state.driveClientId || ''}">
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        <button id="gd-auth" class="ui-btn primary">Authorize & Sync</button>
        <button id="gd-close" class="ui-btn">Close</button>
      </div>
      <small id="gd-status" style="color:var(--text-muted)"></small>
    `, (card, close) => {
      $('#gd-close', card).onclick = close;
      $('#gd-auth', card).onclick = () => {
        state.driveClientId = $('#gd-cid', card).value.trim();
        persistState(true);
        if (!state.driveClientId || !window.google?.accounts?.oauth2) {
          $('#gd-status', card).textContent = 'Google Identity script not ready or missing Client ID.';
          return;
        }
        const client = google.accounts.oauth2.initTokenClient({
          client_id: state.driveClientId,
          scope: 'https://www.googleapis.com/auth/drive.file',
          callback: async (resp) => {
            if (!resp.access_token) return;
            driveToken = resp.access_token;
            $('#gd-status', card).textContent = 'Syncing...';
            try {
              await syncWithGoogleDrive();
              $('#gd-status', card).textContent = 'Synced successfully!';
            } catch (err) {
              $('#gd-status', card).textContent = 'Best-effort sync warning: ' + err.message;
            }
          }
        });
        client.requestAccessToken();
      };
    });
  }

  async function syncWithGoogleDrive() {
    if (!driveToken) return;
    const headers = { Authorization: `Bearer ${driveToken}` };
    const q = encodeURIComponent("name='Grimoire_Canvases' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    let res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}`, { headers }).then((r) => r.json());
    let folderId = res.files?.[0]?.id;
    if (!folderId) {
      const created = await fetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Grimoire_Canvases', mimeType: 'application/vnd.google-apps.folder' })
      }).then((r) => r.json());
      folderId = created.id;
    }
    // Best-effort запис кожного полотна JSON
    for (const c of state.canvases) {
      const fq = encodeURIComponent(`name='${c.id}.json' and '${folderId}' in parents and trashed=false`);
      const existing = await fetch(`https://www.googleapis.com/drive/v3/files?q=${fq}`, { headers }).then((r) => r.json());
      const meta = { name: `${c.id}.json`, parents: existing.files?.[0] ? undefined : [folderId] };
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' }));
      form.append('file', new Blob([JSON.stringify(c)], { type: 'application/json' }));
      const url = existing.files?.[0]
        ? `https://www.googleapis.com/upload/drive/v3/files/${existing.files[0].id}?uploadType=multipart`
        : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
      await fetch(url, { method: existing.files?.[0] ? 'PATCH' : 'POST', headers, body: form });
    }
  }

  // === ДОПОМІЖНІ ФУНКЦІЇ UI ===
  function closeAllPopovers() {
    $$('.floating-panel:not(.richtext-bar)').forEach((p) => p.classList.add('hidden'));
  }

  function positionPopover(pop, left, top) {
    pop.classList.remove('hidden');
    const vw = window.innerWidth, vh = window.innerHeight;
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(left, vw - r.width - 8)) + 'px';
    pop.style.top = Math.max(58, Math.min(top, vh - r.height - 8)) + 'px';
  }

  function ensureTargetBlock() {
    const c = getActiveCanvas();
    let b = c.blocks.find((x) => x.id === selectedBlockId) || c.blocks[0];
    if (!b) {
      const pt = screenToWorld(window.innerWidth / 2, window.innerHeight / 2);
      b = { id: uid(), x: pt.x - 150, y: pt.y - 60, width: 320, height: 'auto', title: 'New Block', html: '', tables: [], images: [], shapes: [], borderWidth: 2, updatedAt: nowStr() };
      c.blocks.push(b);
      selectedBlockId = b.id;
    }
    return b;
  }

  // === ПОДІЇ ІНТЕРФЕЙСУ ===
  function bindEvents() {
    $('#lang-select').onchange = (e) => { state.lang = e.target.value; applyLanguage(); persistState(); };
    $('#menu-theme-btn').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; applyTheme(); persistState(); };
    $('#tb-theme').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; applyTheme(); persistState(); };
    $('#gdrive-btn').onclick = openDriveDialog;

    $('#create-canvas-btn').onclick = () => {
      const c = createCanvasObject();
      state.canvases.unshift(c);
      persistState();
      openCanvas(c.id);
    };

    $('#tb-home').onclick = closeCanvasToMenu;

    $('#tb-new-block').onclick = () => {
      const c = getActiveCanvas();
      if (!c) return;
      pushUndo();
      const pt = screenToWorld(window.innerWidth / 2, window.innerHeight / 2);
      const b = { id: uid(), x: pt.x - 140, y: pt.y - 60, width: 300, height: 'auto', title: 'Block', html: '<p><br></p>', tables: [], images: [], shapes: [], borderWidth: 2, updatedAt: nowStr() };
      c.blocks.push(b);
      selectedBlockId = b.id;
      renderWorkspace();
      persistState();
    };

    $('#tb-shapes').onclick = (e) => {
      e.stopPropagation();
      const pop = $('#shapes-popover');
      const wasHidden = pop.classList.contains('hidden');
      closeAllPopovers();
      if (wasHidden) {
        const r = e.currentTarget.getBoundingClientRect();
        positionPopover(pop, r.left, r.bottom + 8);
      }
    };

    $$('#shapes-popover .pop-item').forEach((btn) => {
      btn.onclick = () => {
        activeShapeDrawTool = btn.dataset.shape;
        $('#tb-shapes').classList.add('active');
        ensureTargetBlock();
        closeAllPopovers();
        renderWorkspace();
      };
    });

    $('#tb-table').onclick = () => {
      pushUndo();
      const b = ensureTargetBlock();
      b.tables = b.tables || [];
      b.tables.push({ id: uid(), gridColor: '#9ca3af', rows: [['Header 1', 'Header 2', 'Header 3'], ['', '', ''], ['', '', '']] });
      markBlockEdited(b);
      renderWorkspace();
      persistState();
    };

    $('#tb-connect').onclick = () => {
      connectMode = !connectMode;
      connectSource = null;
      $('#tb-connect').classList.toggle('active', connectMode);
      $('#workspace-view').classList.toggle('connect-mode', connectMode);
    };

    $('#tb-image').onclick = () => {
      const inp = $('#hidden-image-input');
      inp.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = () => {
          pushUndo();
          const b = ensureTargetBlock();
          b.images = b.images || [];
          b.images.push({ id: uid(), src: r.result, width: 240, height: 0, radius: 4, borderWidth: 0, fit: 'contain' });
          markBlockEdited(b);
          renderWorkspace();
          persistState();
        };
        r.readAsDataURL(file);
        inp.value = '';
      };
      inp.click();
    };

    $('#tb-templates').onclick = (e) => {
      e.stopPropagation();
      const pop = $('#templates-popover');
      const wasHidden = pop.classList.contains('hidden');
      closeAllPopovers();
      if (wasHidden) {
        const r = e.currentTarget.getBoundingClientRect();
        positionPopover(pop, r.left, r.bottom + 8);
      }
    };

    $$('#templates-popover .pop-item').forEach((btn) => {
      btn.onclick = () => {
        pushUndo();
        const c = getActiveCanvas();
        const pt = screenToWorld(window.innerWidth / 2, window.innerHeight / 2);
        const tpl = btn.dataset.tpl;
        const html = tpl === 'checklist'
          ? '<ul><li>☐ Task 1</li><li>☐ Task 2</li></ul>'
          : tpl === 'twoCol'
          ? '<p><b>Summary:</b> ...</p><p><b>Details:</b> ...</p>'
          : '<p>...</p>';
        const b = { id: uid(), x: pt.x - 150, y: pt.y - 60, width: 300, height: 'auto', title: btn.textContent, html, tables: [], images: [], shapes: [], borderWidth: 2, updatedAt: nowStr() };
        c.blocks.push(b);
        selectedBlockId = b.id;
        closeAllPopovers();
        renderWorkspace();
        persistState();
      };
    });

    $('#tb-paperclip').onclick = (e) => { e.stopPropagation(); openPaperclipPopover(); };
    $('#tb-locate').onclick = () => {
      const c = getActiveCanvas();
      if (c?.blocks[0]) focusCameraOnBlock(c.blocks[0].id);
    };
    $('#tb-zoom-in').onclick = () => zoomAt(1.15);
    $('#tb-zoom-out').onclick = () => zoomAt(0.85);
    $('#tb-zoom-reset').onclick = () => {
      const c = getActiveCanvas();
      if (c) { c.viewport.zoom = 1; applyViewportTransform(); persistState(); }
    };
    $('#tb-export').onclick = (e) => { e.stopPropagation(); openExportPopover(); };

    $('#btn-undo').onclick = performUndo;
    $('#btn-redo').onclick = performRedo;

    // Rich text панель
    $$('#richtext-bar .rt-btn').forEach((btn) => {
      btn.onmousedown = (e) => e.preventDefault();
      btn.onclick = () => document.execCommand(btn.dataset.cmd, false, null);
    });
    $('#rt-font').onchange = (e) => document.execCommand('fontName', false, e.target.value);
    $('#rt-size').onchange = (e) => document.execCommand('fontSize', false, e.target.value);
    $('#rt-color').oninput = (e) => document.execCommand('foreColor', false, e.target.value);

    // Збереження виділення тексту для скріпки
    document.addEventListener('selectionchange', () => {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const r = sel.getRangeAt(0);
        if (r.commonAncestorContainer && (r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : r.commonAncestorContainer).closest('.g-rich-content')) {
          savedSelectionRange = r.cloneRange();
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) performRedo(); else performUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        performRedo();
      }
    });

    window.addEventListener('beforeunload', () => persistState(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden) persistState(true); });
  }

  // === ІНІЦІАЛІЗАЦІЯ ===
  async function init() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    const saved = await idb.get('app_state');
    if (saved && Array.isArray(saved.canvases)) {
      state = saved;
    } else {
      state.canvases = [createCanvasObject()];
    }
    applyTheme();
    await loadLogoAsset();
    bindEvents();
    setupViewportInteractions();
    applyLanguage();

    setTimeout(() => {
      $('#splash-screen').style.opacity = '0';
      setTimeout(() => {
        $('#splash-screen').classList.add('hidden');
        $('#menu-view').classList.remove('hidden');
      }, 360);
    }, 1100);
  }

  init();
})();
