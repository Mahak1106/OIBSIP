const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  addPizza,
  getAllPizzas,
  getPizzaById,
  updatePizza,
  deletePizza,
} = require("../controllers/pizzaController");

// Public Routes
router.get("/", getAllPizzas);
router.get("/:id", getPizzaById);

// Admin Routes
router.post("/", protect, adminOnly, addPizza);
router.put("/:id", protect, adminOnly, updatePizza);
router.delete("/:id", protect, adminOnly, deletePizza);

module.exports = router;