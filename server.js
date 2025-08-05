const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const filePath = path.join(__dirname, 'data', 'products.json');

// دریافت لیست محصولات
app.get('/api/products', (req, res) => {
  const data = fs.readFileSync(filePath);
  res.json(JSON.parse(data));
});

// افزودن محصول جدید
app.post('/api/products', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  const newProduct = { ...req.body, id: Date.now() };
  data.unshift(newProduct);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.status(201).json(newProduct);
});

// حذف محصول
app.delete('/api/products/:id', (req, res) => {
  let data = JSON.parse(fs.readFileSync(filePath));
  data = data.filter(product => product.id != req.params.id);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.status(204).end();
});

// اجرای سرور
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 سرور روی پورت ${PORT} اجرا شد`);
});
