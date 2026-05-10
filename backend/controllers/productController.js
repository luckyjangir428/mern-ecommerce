const Product = require("../models/Product");

// GET all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// ADD product (for testing)
exports.addProduct = async (req, res) => {
  const { name, price, image } = req.body;

  const product = new Product({ name, price, image });
  await product.save();

  res.json(product);
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting product" });
  }
};