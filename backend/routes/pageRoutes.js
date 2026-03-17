const fs = require('fs');
const { indexHtmlPath } = require('../config/env');

function handleIndex(req, res) {
  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}

module.exports = {
  handleIndex,
};
