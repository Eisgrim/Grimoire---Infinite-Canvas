'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadFeatures(withMockDom = false) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'www', 'features.js'), 'utf8');
  const sandbox = {
    window: {},
    navigator: {},
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    Promise,
    JSON,
    Date,
    TextEncoder,
    URL,
    Blob
  };
  if (withMockDom) {
    // Minimal DOMParser verification hook if needed
    sandbox.DOMParser = undefined;
  }
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.GrimoireFeatures;
}

const F = loadFeatures(false);

// 1. URI validation
assert.equal(F.isSafeImageSrc('data:image/png;base64,iVBORw0KGgo='), true);
assert.equal(F.isSafeImageSrc('data:image/svg+xml;base64,PHN2Zz4='), false);
assert.equal(F.isSafeImageSrc('javascript:alert(1)'), false);
assert.equal(F.isSafeImageSrc('https://example.com/pic.jpg'), true);

assert.equal(F.isSafeAudioSrc('data:audio/webm;codecs=opus;base64,GkXfo='), true);
assert.equal(F.isSafeAudioSrc('data:audio/mp4;base64,AAAA'), true);
assert.equal(F.isSafeAudioSrc('data:text/html;base64,PHNjcmlwdD4='), false);
assert.equal(F.isSafeAudioSrc('javascript:alert(1)'), false);

// 2. CSS color validation
assert.equal(F.isSafeCssColor('#4f46e5'), true);
assert.equal(F.isSafeCssColor('rgba(255, 10, 20, 0.8)'), true);
assert.equal(F.isSafeCssColor('red; background-image: url(https://evil.test)'), false);
assert.equal(F.isSafeCssColor('expression(alert(1))'), false);
assert.equal(F.sanitizeColor('invalid:color;', '#111111'), '#111111');

// 3. HTML sanitization (fallback regex path in Node)
const dirtyHtml = '<p onclick="alert(1)">Hello</p><script>evil()</script><iframe srcdoc="<script>1</script>"></iframe><a href="javascript:alert(2)">bad</a><img src="data:image/svg+xml;base64,AAA">';
const cleanHtml = F.sanitizeHtml(dirtyHtml);
assert.equal(/<script/i.test(cleanHtml), false);
assert.equal(/<iframe/i.test(cleanHtml), false);
assert.equal(/onclick=/i.test(cleanHtml), false);
assert.equal(/srcdoc=/i.test(cleanHtml), false);
assert.equal(/javascript:/i.test(cleanHtml), false);
assert.equal(/data:image\/svg\+xml/i.test(cleanHtml), false);
assert.equal(/Hello/.test(cleanHtml), true);

// 4. Canvas import normalization
const maliciousCanvas = {
  id: 'c_test',
  name: 'Audit Test',
  icon: { type: 'image', value: 'javascript:alert(1)', bg: 'red;position:fixed' },
  blocks: [
    {
      id: 'b1',
      x: 100,
      y: 120,
      width: 320,
      height: 'auto',
      bgColor: 'red; content: "x"',
      textColor: '#111827',
      borderColor: 'expression(1)',
      highlightColor: '#3b82f6',
      html: '<p onmouseover="alert(1)">Safe text</p><script>bad()</script>',
      shapes: [{ id: 'dead_shape' }],
      images: [
        { id: 'im1', src: 'data:image/png;base64,AAAA', borderColor: 'bad;x:1', fit: 'evil' },
        { id: 'im2', src: 'data:image/svg+xml;base64,PHN2Zz4=' }
      ],
      audios: [
        { id: 'a1', src: 'data:audio/webm;base64,AAAA' },
        { id: 'a2', src: 'javascript:alert(1)' }
      ],
      sketches: [
        { id: 's1', dataUrl: 'data:image/png;base64,AAAA', penColor: 'red;x:1', penSize: 999 },
        { id: 's2', dataUrl: 'javascript:alert(1)' }
      ],
      tables: [
        {
          id: 't1',
          gridColor: 'bad;color:red',
          hasHtmlCells: true,
          rows: [['<svg viewBox="0 0 24 24"><path d="M0 0"/></svg>', '<img src=x onerror=alert(1)>']]
        }
      ]
    }
  ],
  connections: [
    {
      id: 'cn1" onload="alert(1)',
      from: { blockId: 'b1', side: 'right' },
      to: { blockId: 'b1', side: 'left' },
      color: 'red;foo:bar',
      thickness: 50,
      style: 'invalid'
    }
  ]
};

const norm = F.normalizeImportedCanvas(maliciousCanvas);
const nb = norm.blocks[0];
assert.equal('shapes' in nb, false);
assert.equal(nb.bgColor, '');
assert.equal(nb.textColor, '#111827');
assert.equal(nb.borderColor, '');
assert.equal(nb.highlightColor, '#3b82f6');
assert.equal(/onmouseover|<script/i.test(nb.html), false);
assert.equal(nb.images.length, 1);
assert.equal(nb.images[0].borderColor, '#4f46e5');
assert.equal(nb.images[0].fit, 'contain');
assert.equal(nb.audios.length, 1);
assert.equal(nb.sketches.length, 1);
assert.equal(nb.sketches[0].penColor, '#4f46e5');
assert.equal(nb.sketches[0].penSize, 14);
assert.equal(nb.tables[0].gridColor, '#9ca3af');
assert.equal(/onerror=/i.test(nb.tables[0].rows[0][1]), false);
assert.equal(/<svg/.test(nb.tables[0].rows[0][0]), true);
assert.equal(norm.icon.type, 'char');
assert.equal(norm.connections[0].color, '#4f46e5');
assert.equal(norm.connections[0].thickness, 10);
assert.equal(norm.connections[0].style, 'solid');
assert.equal(/["<>]/.test(norm.connections[0].id), false);

// 5. Connection obstacle routing
const route = F.computeConnectionRoute({
  p1: { x: 100, y: 100 },
  side1: 'right',
  fromRect: { id: 'b1', x: 0, y: 50, w: 100, h: 100 },
  p2: { x: 400, y: 100 },
  side2: 'left',
  toRect: { id: 'b2', x: 400, y: 50, w: 100, h: 100 },
  obstacles: [
    { id: 'b1', x: 0, y: 50, w: 100, h: 100 },
    { id: 'b2', x: 400, y: 50, w: 100, h: 100 },
    { id: 'obs', x: 200, y: 40, w: 100, h: 120 }
  ],
  curved: true
});
assert.equal(typeof route.d, 'string');
assert.ok(route.d.length > 10);
assert.equal(route.isDirectBezier, false);

console.log('ALL_UNIT_TESTS_PASSED');
