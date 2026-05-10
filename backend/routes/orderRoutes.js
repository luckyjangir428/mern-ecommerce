const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Cart = require("../models/Cart");

// PLACE ORDER
router.post("/place", async (req, res) => {
  const { userId } = req.body;

  const cartItems = await Cart.find({ userId });

  if (cartItems.length === 0) {
    return res.status(400).json({ msg: "Cart is empty" });
  }

  // prepare order items
  const items = cartItems.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
  }));

  // calculate total
  let total = 0;
  for (let item of cartItems) {
    total += item.quantity * 1000; // simple demo (can improve)
  }

  const order = new Order({
    userId,
    items,
    total,
  });

  await order.save();

  // 🧹 clear cart
  await Cart.deleteMany({ userId });

  res.json({ msg: "Order placed successfully" });
});

module.exports = router;