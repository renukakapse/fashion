import express from "express";
import {
  getALLOrders,
  updateOrderStatus,
  deleteOrder,
  getAllCarts,
} from "../../controller/admin/adminOrderController.js";

const router = express.Router();

// Order Routes
router.get("/", getALLOrders);
router.put("/:id", updateOrderStatus);
router.delete("/:id", deleteOrder);

// Cart Routes
router.get("/carts", getAllCarts);

export default router;