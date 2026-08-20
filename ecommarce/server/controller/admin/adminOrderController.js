import Cart from "../../model/cartModel.js";
import Order from "../../model/orderModel.js";

// =======================
// Get All Orders
// =======================
export const getALLOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "Username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// =======================
// Update Order Status
// =======================
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update order",
      error: error.message,
    });
  }
};

// =======================
// Delete Order
// =======================
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
      deletedOrderId: id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete order",
      error: error.message,
    });
  }
};

// =======================
// Get All Carts
// =======================
export const getAllCarts = async (req, res) => {
  try {
    const carts = await Cart.find()
      .populate("userId", "Username email")
      .populate("items.productId", "pName price stock");

    res.status(200).json({
      success: true,
      message: "All carts fetched successfully",
      count: carts.length,
      carts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch carts",
      error: error.message,
    });
  }
};