const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "Base",
        "Sauce",
        "Cheese",
        "Vegetable",
      ],
      required: true,
    },

    stock: {
      type: Number,
      default: 100,
    },

    threshold: {
      type: Number,
      default: 20,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Inventory",
  inventorySchema
);