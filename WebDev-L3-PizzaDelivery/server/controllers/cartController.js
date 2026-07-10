const Cart = require("../models/Cart");
const Pizza = require("../models/Pizza");

// =======================
// Add To Cart
// =======================

exports.addToCart = async (req, res) => {
  try {

    const {
      pizzaId,
      quantity,
      base,
      sauce,
      cheese,
      vegetables,
      price,
    } = req.body;

    const pizza = await Pizza.findById(pizzaId);

    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: "Pizza not found",
      });
    }

    const existingItem = await Cart.findOne({
      user: req.user._id,
      pizza: pizzaId,
      base,
      sauce,
      cheese,
      vegetables,
    });

    if (existingItem) {

      existingItem.quantity += quantity || 1;

      await existingItem.save();

      return res.status(200).json({
        success: true,
        message: "Cart Updated",
        cart: existingItem,
      });

    }

    const cart = await Cart.create({

      user: req.user._id,

      pizza: pizzaId,

      base,

      sauce,

      cheese,

      vegetables,

      price,

      quantity: quantity || 1,

    });

    res.status(201).json({

      success: true,

      message: "Pizza Added To Cart",

      cart,

    });

  }
    catch (error) {

    console.error("Add To Cart Error:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// =======================
// Get Cart
// =======================

exports.getCart = async (req, res) => {

  try {

    const cart = await Cart.find({
      user: req.user._id,
    }).populate("pizza");

    res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// =======================
// Update Quantity
// =======================

exports.updateCart = async (req, res) => {

  try {

    const { quantity } = req.body;

    const cart = await Cart.findById(req.params.id);

    if (!cart) {

      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });

    }

    cart.quantity = quantity;

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Cart Updated",
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// =======================
// Remove Cart Item
// =======================

exports.removeCart = async (req, res) => {

  try {

    const cart = await Cart.findById(req.params.id);

    if (!cart) {

      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });

    }

    await cart.deleteOne();

    res.status(200).json({
      success: true,
      message: "Item Removed",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};