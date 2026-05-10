const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Add to cart
router.post("/add", async (req, res) => {
  const { userId, productId } = req.body;

  const existing = await Cart.findOne({ userId, productId });

  if (existing) {
    existing.quantity += 1;
    await existing.save();
    return res.json(existing);
  }

  const item = new Cart({ userId, productId });
  await item.save();

  res.json(item);
});

//  Get cart with product details
router.get("/:userId", async (req, res) => {
  const cartItems = await Cart.find({ userId: req.params.userId });

  const result = [];

  for (let item of cartItems) {
    const product = await Product.findById(item.productId);

    if (product) { 
      result.push({
        _id: item._id,
        product,
      });
    }
  }

  res.json(result);
});

// remove item
router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ msg: "Removed" });
});

router.put("/update/:id", async (req, res) => {
  const { quantity } = req.body;

  const item = await Cart.findByIdAndUpdate(
  req.params.id,
  { quantity },
  { returnDocument: "after" }
);

  res.json(item);
});

module.exports = router;