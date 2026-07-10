const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getOrders,
  getAllOrders,
  updateOrderStatus,
  createRazorpayOrder,
  verifyPayment,
} = require("../controllers/orderController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// User Routes

router.post("/", protect, placeOrder);
router.get("/", protect, getOrders);
router.post("/create-order", protect, createRazorpayOrder);
router.post("/verify-payment", protect, verifyPayment);

// Admin Routes
router.get("/all", protect, adminOnly, getAllOrders);

router.put(
  "/:id",
  protect,
  adminOnly,
  updateOrderStatus
);

module.exports = router;