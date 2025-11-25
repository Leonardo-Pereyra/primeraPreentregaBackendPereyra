const fs = require('fs').promises;

class ProductManager {
  constructor(filePath) {
    this.path = filePath || 'data/products.json';
  }

  async _readFile() {
    try {
      const raw = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(raw || '[]');
    } catch (err) {
      if (err.code === 'ENOENT') return [];
      throw err;
    }
  }

  async _writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2));
  }

  async getAll() {
    return await this._readFile();
  }

  async getById(id) {
    const items = await this._readFile();
    return items.find(p => String(p.id) === String(id)) || null;
  }

  async _generateId(items) {
    const ids = items.map(i => Number(i.id)).filter(n => !Number.isNaN(n));
    const max = ids.length ? Math.max(...ids) : 0;
    return max + 1;
  }

  async add(productData) {
    const items = await this._readFile();
    const id = await this._generateId(items);
    const newProd = { id, ...productData };
    items.push(newProd);
    await this._writeFile(items);
    return newProd;
  }

  async update(id, updateData) {
    const items = await this._readFile();
    const idx = items.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return null;
    delete updateData.id;
    items[idx] = { ...items[idx], ...updateData };
    await this._writeFile(items);
    return items[idx];
  }

  async delete(id) {
    const items = await this._readFile();
    const idx = items.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return false;
    items.splice(idx, 1);
    await this._writeFile(items);
    return true;
  }
}

module.exports = ProductManager;