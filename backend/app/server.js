const http = require('http');
const { PORT } = require('../config/env');
const { ensureDataDir, handleSubmit } = require('../routes/formRoutes');
const { handleIndex } = require('../routes/pageRoutes');
const { serveStatic } = require('../routes/staticRoutes');

function requestHandler(req, res) {
  if (req.method === 'POST' && req.url === '/submit') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => handleSubmit(body, res));
    return;
  }

  if (req.method !== 'GET') {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  if (req.url === '/' || req.url === '/index.html') {
    handleIndex(req, res);
    return;
  }

  if (req.url.startsWith('/css/') || req.url.startsWith('/js/')) {
    serveStatic(req, res, req.url);
    return;
  }

  res.writeHead(404);
  res.end('Not found');
}

function start() {
  ensureDataDir();
  const server = http.createServer(requestHandler);
  server.listen(PORT, () => {
    console.log('Server listening on port', PORT);
  });
}

module.exports = {
  start,
};
