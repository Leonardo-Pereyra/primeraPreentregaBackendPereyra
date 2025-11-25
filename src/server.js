const express = require('express');

const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');

const app = express();
const PORT = 8080;

app.use(express.json());

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

app.get('/', (req, res) => {
  res.send('API Products & Carts - Entrega 1');
});

app.listen(PORT, () => console.log(`Server escuchando en http://localhost:${PORT}`));