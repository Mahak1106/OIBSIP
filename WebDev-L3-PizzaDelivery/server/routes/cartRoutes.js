const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeCart,
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

router.post("/add", protect, addToCart);

router.get("/", protect, getCart);

router.put("/:id", protect, updateCart);

router.delete("/:id", protect, removeCart);

module.exports = router;