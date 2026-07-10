const express = require("express");
const router = express.Router();

const {
  getInventory,
  updateStock,
  addInventory,
  deleteInventory,
} = require("../controllers/inventoryController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// View Inventory
router.get("/", protect, adminOnly, getInventory);

// Add Inventory Item
router.post("/", protect, adminOnly, addInventory);

// Update Stock
router.put("/:id", protect, adminOnly, updateStock);

// Delete Inventory Item
router.delete("/:id", protect, adminOnly, deleteInventory);

module.exports = router;