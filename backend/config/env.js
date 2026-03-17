const path = require('path');

const DATA_DIR = process.env.DATA_DIR || '/app/data';
const PORT = process.env.PORT || 80;

const projectRoot = path.resolve(__dirname, '..', '..');
const frontendDir = path.join(projectRoot, 'frontend');
const indexHtmlPath = path.join(frontendDir, 'index.html');

module.exports = {
  DATA_DIR,
  PORT,
  frontendDir,
  indexHtmlPath,
};
