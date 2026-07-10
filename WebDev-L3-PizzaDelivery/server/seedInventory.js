const mongoose = require("mongoose");
require("dotenv").config();

const Inventory = require("./models/Inventory");

mongoose.connect(process.env.MONGO_URI);

const items = [
  // Bases
  { name: "Thin Crust", category: "Base", stock: 100 },
  { name: "Pan", category: "Base", stock: 100 },
  { name: "Stuffed", category: "Base", stock: 100 },
  { name: "Cheese Burst", category: "Base", stock: 100 },
  { name: "Whole Wheat", category: "Base", stock: 100 },

  // Sauces
  { name: "Tomato", category: "Sauce", stock: 100 },
  { name: "BBQ", category: "Sauce", stock: 100 },
  { name: "White Sauce", category: "Sauce", stock: 100 },
  { name: "Mexican", category: "Sauce", stock: 100 },
  { name: "Peri Peri", category: "Sauce", stock: 100 },

  // Cheese
  { name: "Mozzarella", category: "Cheese", stock: 100 },
  { name: "Cheddar", category: "Cheese", stock: 100 },
  { name: "Parmesan", category: "Cheese", stock: 100 },
  { name: "Mix Cheese", category: "Cheese", stock: 100 },

  // Vegetables
  { name: "Onion", category: "Vegetable", stock: 100 },
  { name: "Capsicum", category: "Vegetable", stock: 100 },
  { name: "Corn", category: "Vegetable", stock: 100 },
  { name: "Olives", category: "Vegetable", stock: 100 },
  { name: "Jalapeno", category: "Vegetable", stock: 100 },
  { name: "Mushroom", category: "Vegetable", stock: 100 },
];

(async () => {
  try {
    await Inventory.deleteMany();
    await Inventory.insertMany(items);

    console.log("✅ Inventory Seeded");

    process.exit();

  } catch (err) {

    console.log(err);

    process.exit(1);

  }
})();