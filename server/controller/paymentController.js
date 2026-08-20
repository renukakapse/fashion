import crypto from "crypto";
import razorpay from "../utils/razorpay.js";
import Cart from "../model/cartModel.js";
import Order from "../model/orderModel.js";

// =====================================================
// CREATE RAZORPAY ORDER
// =====================================================

export const createRazorpayOrder = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    console.log("RAZORPAY CREATE BODY:", req.body);

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    return res.status(200).json({
      success: true,
      message: "Razorpay order created",
      order: razorpayOrder,
    });
  } catch (error) {
    console.error(
      "RAZORPAY CREATE ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to create payment order",
      error: error.message,
    });
  }
};

// =====================================================
// VERIFY PAYMENT + CREATE ACTUAL ORDER
// =====================================================

export const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      userId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      shippingAddress,
    } = req.body;

    console.log(
      "RAZORPAY VERIFY BODY:",
      req.body
    );

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details missing",
      });
    }

    // =================================================
    // VERIFY SIGNATURE
    // =================================================

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_KEY_SECRET
        )
        .update(body)
        .digest("hex");

    if (
      expectedSignature !==
      razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // =================================================
    // GET CART
    // =================================================

    const cart =
      await Cart.findOne({ userId })
        .populate("items.productId");

    if (
      !cart ||
      !cart.items ||
      cart.items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // =================================================
    // CREATE ORDER ITEMS
    // =================================================

    const orderItems = [];

    let subtotal = 0;

    for (const item of cart.items) {
      const product = item.productId;

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      if (
        product.stock <
        item.quantity
      ) {
        return res.status(400).json({
          success: false,
          message:
            `Insufficient stock for ${product.pName}`,
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.pName,
        quantity: item.quantity,
        price: product.price,
        selectedSize:
          item.selectedSize || "",
      });

      subtotal +=
        Number(product.price) *
        Number(item.quantity);
    }

    // =================================================
    // DELIVERY
    // =================================================

    const deliveryCharge =
      subtotal >= 999 ? 0 : 99;

    const totalAmount =
      subtotal + deliveryCharge;

    // =================================================
    // UPDATE STOCK
    // =================================================

    for (const item of cart.items) {
      const product = item.productId;

      product.stock -= item.quantity;

      await product.save();
    }

    // =================================================
    // CREATE ORDER
    // =================================================

    const order = await Order.create({
      userId,

      items: orderItems,

      totalAmount,

      shippingAddress,

      paymentMethod: "ONLINE",

      paymentStatus: "Paid",

      razorpayOrderId:
        razorpay_order_id,

      razorpayPaymentId:
        razorpay_payment_id,

      razorpaySignature:
        razorpay_signature,
    });

    // =================================================
    // CLEAR CART
    // =================================================

    await Cart.findOneAndDelete({
      userId,
    });

    return res.status(201).json({
      success: true,

      message:
        "Payment successful and order placed",

      order,
    });
  } catch (error) {
    console.error(
      "VERIFY PAYMENT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Payment verification failed",

      error: error.message,
    });
  }
};