const express = require('express');
const ProductManager = require('../managers/ProductManager');

const router = express.Router();
const pm = new ProductManager();

router.get('/', async (req, res) => {
  const prods = await pm.getAll();
  res.json(prods);
});

router.get('/:pid', async (req, res) => {
  const { pid } = req.params;
  const prod = await pm.getById(pid);
  if (!prod) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(prod);
});

router.post('/', async (req, res) => {
  const {
    title,
    description,
    code,
    price,
    status = true,
    stock,
    category,
    thumbnails = []
  } = req.body;

  if (!title || !description || !code || price == null || stock == null || !category) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const newProd = await pm.add({ title, description, code, price, status, stock, category, thumbnails });
  res.status(201).json(newProd);
});

router.put('/:pid', async (req, res) => {
  const { pid } = req.params;
  const updates = req.body;
  const updated = await pm.update(pid, updates);
  if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(updated);
});

router.delete('/:pid', async (req, res) => {
  const { pid } = req.params;
  const deleted = await pm.delete(pid);
  if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json({ success: true });
});

module.exports = router;