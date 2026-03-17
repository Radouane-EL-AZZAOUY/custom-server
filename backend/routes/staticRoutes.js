const fs = require('fs');
const path = require('path');
const { frontendDir } = require('../config/env');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
};

function serveStatic(req, res, urlPath) {
  const pathname = urlPath.split('?')[0];
  const filePath = path.resolve(frontendDir, pathname.replace(/^\//, ''));

  if (!filePath.startsWith(path.resolve(frontendDir))) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const content = fs.readFileSync(filePath, 'utf8');

  res.writeHead(200, { 'Content-Type': contentType });
  res.end(content);
}

module.exports = {
  serveStatic,
};
