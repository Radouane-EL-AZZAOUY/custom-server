const fs = require('fs');
const path = require('path');
const { DATA_DIR } = require('../config/env');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function handleSubmit(body, res) {
  try {
    ensureDataDir();
    const data = JSON.parse(body);
    const filename = `data-${Date.now()}.json`;
    const filepath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf8');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, file: filename }));
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: e.message }));
  }
}

module.exports = {
  ensureDataDir,
  handleSubmit,
};
