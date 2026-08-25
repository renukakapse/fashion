import User from "../../model/userModel.js";
import Product from "../../model/productModel.js";
import Order from "../../model/orderModel.js";

export const getDashboardstatus = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    const revenueData = await Order.aggregate([
      {
        $match: {
          orderStatus: { $ne: "Cancelled" }, // schema प्रमाणे field name ठेवा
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
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("userId", "name email");

    res.status(200).json({
      message: "Dashboard status fetched successfully",
      status: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
      },
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard status",
      error: error.message,
    });
  }
};