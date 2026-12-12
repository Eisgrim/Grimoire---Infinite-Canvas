const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const wwwDir = path.join(__dirname, 'www');

// Serve root logo.png at /logo.png when not copied into www/
app.get('/logo.png', (_req, res) => {
  res.sendFile(path.join(__dirname, 'logo.png'));
});

app.use(express.static(wwwDir));

app.get('/', (_req, res) => {
  res.sendFile(path.join(wwwDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Grimoire server listening on http://${HOST}:${PORT}`);
});
