const router = require("express").Router();
const { getProducts, addProduct } = require("../controllers/productController");
const { deleteProduct } = require("../controllers/productController");
router.get("/", getProducts);
router.post("/add", addProduct);
router.delete("/:id", deleteProduct);

module.exports = router;