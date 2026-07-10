const User = require("../models/User");
const Pizza = require("../models/Pizza");
const Order = require("../models/Order");

// Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalPizzas = await Pizza.countDocuments();

    const totalOrders = await Order.countDocuments();

    const revenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$total",
          },
        },
      },
    ]);

    const topPizza = await Order.aggregate([
  { $unwind: "$items" },

  {
    $group: {
      _id: "$items.pizza",
      totalSold: {
        $sum: "$items.quantity",
      },
    },
  },

  {
    $sort: {
      totalSold: -1,
    },
  },

  {
    $limit: 1,
  },

  {
    $lookup: {
      from: "pizzas",
      localField: "_id",
      foreignField: "_id",
      as: "pizza",
    },
  },

  {
    $unwind: "$pizza",
  },
]);

const lowStockPizzas = await Pizza.find({
  stock: { $lt: 10 },
}).select("name stock");

    res.status(200).json({
  success: true,

  totalUsers,

  totalPizzas,

  totalOrders,

  totalRevenue:
    revenue.length > 0
      ? revenue[0].totalRevenue
      : 0,

  bestSellingPizza:
    topPizza.length > 0
      ? {
          name: topPizza[0].pizza.name,
          sold: topPizza[0].totalSold,
        }
      : null,

  lowStockPizzas,
});
 


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};