import express from "express";

import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItemQuantity,
} from "../controller/cartController.js";

const router = express.Router();

// Get cart
router.get("/:userId", getCart);

// Add product
router.post("/add", addToCart);

// Update quantity
router.put("/update", updateCartItemQuantity);

// Remove product
router.delete("/remove", removeFromCart);

export default router;