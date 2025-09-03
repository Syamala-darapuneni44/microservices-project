const express = require("express");
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" }
];

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Add product
app.post("/products", (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));
