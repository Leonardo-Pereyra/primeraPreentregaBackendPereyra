const fs = require('fs').promises;

async function fileExists(path) {
  try {
    await fs.access(path);
    return true;
  } catch (err) {
    return false;
  }
}

module.exports = { fileExists };