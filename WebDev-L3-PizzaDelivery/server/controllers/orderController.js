const Order = require("../models/Order");
const Cart = require("../models/Cart");
const crypto = require("crypto");
const razorpay = require("../config/razorpay");
const User = require("../models/User");
const transporter = require("../config/mail");
const Inventory = require("../models/Inventory");
// Create Razorpay Order
exports.createRazorpayOrder = async (req, res) => {
  try {
    const cart = await Cart.find({
      user: req.user._id,
    }).populate("pizza");

    if (cart.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const subtotal = cart.reduce(
      (sum, item) => sum + item.pizza.price * item.quantity,
      0
    );

    const gst = subtotal * 0.05;
    const deliveryCharge = 50;
    const total = subtotal + gst + deliveryCharge;

    const options = {
      amount: Math.round(total * 100), // paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order,
      total,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Verify Razorpay Payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body =
      razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment Verification Failed",
      });
    }

    res.status(200).json({
      success: true,
      message: "Payment Verified Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { address, paymentMethod } = req.body;

    const cart = await Cart.find({
      user: req.user._id,
    }).populate("pizza");

    const user = await User.findById(req.user._id);

    if (cart.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const subtotal = cart.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    const gst = subtotal * 0.05;

    const deliveryCharge = 50;

    const total =
      subtotal + gst + deliveryCharge;

    const orderItems = cart
      .map(
        (item) =>
          `• ${item.pizza.name} × ${item.quantity}`
      )
      .join("<br>");

    const order = await Order.create({

      user: req.user._id,

      items: cart.map((item) => ({

        pizza: item.pizza._id,

        quantity: item.quantity,

        base: item.base,

        sauce: item.sauce,

        cheese: item.cheese,

        vegetables: item.vegetables,

        price: item.price,

      })),

      address,

      paymentMethod,

      subtotal,

      gst,

      deliveryCharge,

      total,

    });

    // ================================
// Update Inventory Automatically
// ================================

for (const item of cart) {

  // Base
  const base = await Inventory.findOne({
    name: item.base,
    category: "Base",
  });

  if (base) {
    base.stock -= item.quantity;
    await base.save();
  }

  // Sauce
  const sauce = await Inventory.findOne({
    name: item.sauce,
    category: "Sauce",
  });

  if (sauce) {
    sauce.stock -= item.quantity;
    await sauce.save();
  }

  // Cheese
  const cheese = await Inventory.findOne({
    name: item.cheese,
    category: "Cheese",
  });

  if (cheese) {
    cheese.stock -= item.quantity;
    await cheese.save();
  }

  // Vegetables
  for (const veg of item.vegetables) {

    const vegetable = await Inventory.findOne({
      name: veg,
      category: "Vegetable",
    });

    if (vegetable) {
      vegetable.stock -= item.quantity;
      await vegetable.save();
    }

  }

}

        await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "🍕 PizzaHub - Order Confirmed",
      html: `
        <h2>Thank you for your order, ${user.name}! 🍕</h2>

        <p>Your order has been placed successfully.</p>

        <h3>Order Details</h3>

        ${cart
          .map(
            (item) => `
            <div style="margin-bottom:15px;">
              <strong>${item.pizza.name}</strong><br>

              Quantity : ${item.quantity}<br>

              Base : ${item.base}<br>

              Sauce : ${item.sauce}<br>

              Cheese : ${item.cheese}<br>

              Vegetables :
              ${
                item.vegetables.length
                  ? item.vegetables.join(", ")
                  : "None"
              }<br>

              Price : ₹${(
                item.price * item.quantity
              ).toFixed(2)}
            </div>
          `
          )
          .join("")}

        <hr>

        <p><strong>Subtotal :</strong> ₹${subtotal.toFixed(2)}</p>

        <p><strong>GST :</strong> ₹${gst.toFixed(2)}</p>

        <p><strong>Delivery :</strong> ₹${deliveryCharge}</p>

        <h2>Total : ₹${total.toFixed(2)}</h2>

        <p>
          <strong>Delivery Address</strong>
        </p>

        <p>${address}</p>

        <p>
          Estimated Delivery Time :
          <strong>30 Minutes</strong>
        </p>

      `,
    });

    await Cart.deleteMany({
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Order Placed Successfully",
      order,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// User Orders
exports.getOrders = async (req, res) => {

  try {

    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.pizza")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// Admin Orders
exports.getAllOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("user")
      .populate("items.pizza");

    res.json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
// Update Order Status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};