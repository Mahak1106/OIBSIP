const Inventory = require("../models/Inventory");

// Get All Inventory
exports.getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find().sort({
      category: 1,
      name: 1,
    });

    res.status(200).json({
      success: true,
      inventory,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Stock
exports.updateStock = async (req, res) => {
  try {

    const inventory = await Inventory.findById(
      req.params.id
    );

    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      });
    }

    inventory.stock = req.body.stock;

    await inventory.save();

    res.status(200).json({
      success: true,
      message: "Inventory updated successfully",
      inventory,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Add Inventory Item
exports.addInventory = async (req, res) => {
  try {

    const inventory = await Inventory.create(req.body);

    res.status(201).json({
      success: true,
      inventory,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Delete Inventory Item
exports.deleteInventory = async (req, res) => {
  try {

    const inventory = await Inventory.findById(
      req.params.id
    );

    if (!inventory) {
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      });
    }

    await inventory.deleteOne();

    res.status(200).json({
      success: true,
      message: "Inventory deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};