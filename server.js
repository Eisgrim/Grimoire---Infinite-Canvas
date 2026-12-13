const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const wwwDir = path.join(__dirname, 'www');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  next();
});

// Serve root logo.png at /logo.png when not copied into www/
app.get('/logo.png', (_req, res) => {
  res.sendFile(path.join(__dirname, 'logo.png'));
});

app.use(express.static(wwwDir, {
  setHeaders(res, filePath) {
    if (/\.(html|js|css|json)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    }
  }
}));

app.get('/', (_req, res) => {
  res.sendFile(path.join(wwwDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Grimoire server listening on http://${HOST}:${PORT}`);
});
