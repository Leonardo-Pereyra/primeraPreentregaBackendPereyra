const fs = require('fs').promises;

class CartManager {
  constructor(filePath) {
    this.path = filePath || 'data/carts.json';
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

  async _generateId(items) {
    const ids = items.map(i => Number(i.id)).filter(n => !Number.isNaN(n));
    const max = ids.length ? Math.max(...ids) : 0;
    return max + 1;
  }

  async createCart() {
    const carts = await this._readFile();
    const id = await this._generateId(carts);
    const newCart = { id, products: [] };
    carts.push(newCart);
    await this._writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this._readFile();
    return carts.find(c => String(c.id) === String(id)) || null;
  }

  async addProductToCart(cartId, productId) {
    const carts = await this._readFile();
    const idx = carts.findIndex(c => String(c.id) === String(cartId));
    if (idx === -1) return null;

    const cart = carts[idx];
    const prodIdx = cart.products.findIndex(p => String(p.product) === String(productId));
    if (prodIdx === -1) {
      cart.products.push({ product: productId, quantity: 1 });
    } else {
      cart.products[prodIdx].quantity += 1;
    }

    carts[idx] = cart;
    await this._writeFile(carts);
    return cart;
  }
}

module.exports = CartManager;