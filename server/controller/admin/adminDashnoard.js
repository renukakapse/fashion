import User from "../../model/user/user.js";
import Product from "../../model/productModel.js";
import Order from "../../model/order/order.js";

// ===============================
// ADMIN DASHBOARD STATUS
// ===============================
export const getDashboardstatus = async (req, res) => {
  try {
    // ===============================
    // TOTAL USERS
    // ===============================
    const totalUsers = await User.countDocuments();

    // ===============================
    // TOTAL PRODUCTS
    // ===============================
    const totalProducts = await Product.countDocuments();

    // ===============================
    // TOTAL ORDERS
    // ===============================
    const totalOrders = await Order.countDocuments();

    // ===============================
    // TOTAL REVENUE
    // ===============================
    const revenueResult = await Order.aggregate([
      {
        $match: {
          status: {
            $nin: ["cancelled", "Cancelled"],
          },
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$totalAmount",
          },
        },
      },
    ]);

    const totalRevenue =
      revenueResult.length > 0
        ? revenueResult[0].totalRevenue
        : 0;

    // ===============================
    // RESPONSE
    // ===============================
    return res.status(200).json({
      success: true,

      users: totalUsers,
      products: totalProducts,
      orders: totalOrders,
      revenue: totalRevenue,

      // Extra clear names
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
    });
  } catch (error) {
    console.log(
      "DASHBOARD ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard data",
      error: error.message,
    });
  }
};