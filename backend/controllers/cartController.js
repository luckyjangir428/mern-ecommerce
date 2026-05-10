const Cart = require("../models/Cart");

// ADD TO CART
exports.addToCart = async (req, res) => {
  const { userId, productId } = req.body;

  let item = await Cart.findOne({ userId, productId });

  if (item) {
    item.quantity += 1;
    await item.save();
  } else {
    item = new Cart({ userId, productId });
    await item.save();
  }

  res.json(item);
};

// GET CART
exports.getCart = async (req, res) => {
  const { userId } = req.params;

  const items = await Cart.find({ userId });
  res.json(items);
};

// DELETE from cart
exports.removeFromCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ msg: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ msg: "Error removing item" });
  }
};