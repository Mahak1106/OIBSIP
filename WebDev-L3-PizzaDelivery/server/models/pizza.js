const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      enum: ["Veg", "Non-Veg", "Special"],
      default: "Veg",
    },

    image: {
      type: String,
      default: "",
    },

    size: [
      {
        type: String,
        enum: ["Small", "Medium", "Large"],
      },
    ],

    crust: [
  {
    type: String,
    enum: ["Thin Crust", "Pan", "Cheese Burst"],
  },
],

    toppings: [
      {
        type: String,
      },
    ],

    stock: {
      type: Number,
      default: 100,
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Pizza", pizzaSchema);