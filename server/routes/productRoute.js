import express from "express";

import {
  createProduct,
  getallproduct,
  getproductid,
  updateproduct,
  deleteproduct,
  getLowStockProducts,
} from "../controller/productController.js";

import upload from "../middleware/multer.js";

const router = express.Router();

// =====================================================
// CREATE PRODUCT
// =====================================================

router.post(
  "/createproduct",
  upload.array("images", 5),
  createProduct
);

// =====================================================
// GET ALL PRODUCTS
// =====================================================

router.get(
  "/getallproduct",
  getallproduct
);

// =====================================================
// LOW STOCK
// =====================================================

router.get(
  "/low-stock",
  getLowStockProducts
);

// =====================================================
// GET SINGLE PRODUCT
// =====================================================

router.get(
  "/getproductId/:id",
  getproductid
);

// =====================================================
// UPDATE PRODUCT
// =====================================================

router.put(
  "/updateproduct/:id",
  upload.array("images", 5),
  updateproduct
);

// =====================================================
// DELETE PRODUCT
// =====================================================

router.delete(
  "/deleteproduct/:id",
  deleteproduct
);

export default router;