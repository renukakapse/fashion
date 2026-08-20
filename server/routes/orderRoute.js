import express from "express";

import {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from "../controller/orderController.js";

const router = express.Router();

// User
router.post("/checkout", createOrder);

router.get("/user/:userId", getUserOrders);

router.get("/:orderId", getOrderById);

// Admin
router.get("/admin/all", getAllOrders);

router.put(
  "/admin/:orderId/status",
  updateOrderStatus
);

export default router;