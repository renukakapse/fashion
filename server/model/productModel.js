import mongoose from "mongoose";

// =====================================================
// PRODUCT TYPE LIST
// =====================================================

const productTypeOptions = [
  "T-Shirt",
  "Shirt",
  "Hoodies",
  "Jackets",
  "Pants",
  "Jeans",
  "Formal",
  "Casual",
  "Traditional",
  "Sweatshirts",
  "Shorts",
  "Dresses",
  "Tops",
  "Party Wear",
];

// =====================================================
// PRODUCT SCHEMA
// =====================================================

const productSchema = new mongoose.Schema(
  {
    // =================================================
    // PRODUCT NAME
    // =================================================

    pName: {
      type: String,
      required: true,
      trim: true,
    },

    // =================================================
    // DESCRIPTION
    // =================================================

    desc: {
      type: String,
      required: true,
      trim: true,
    },

    // =================================================
    // MAIN CATEGORY
    // Men / Women / Kids
    // =================================================

    category: {
      type: String,
      required: true,
      trim: true,
      enum: ["Men", "Women", "Kids"],
    },

    // =================================================
    // PRODUCT TYPE
    // T-Shirt / Shirt / Jeans / Pants etc.
    // =================================================

    productType: {
      type: String,
      required: true,
      trim: true,
      enum: productTypeOptions,
    },

    // =================================================
    // KIDS TYPE
    // Boys / Girls
    // =================================================

    type: {
      type: String,
      trim: true,
      default: "",
      enum: ["", "Boys", "Girls"],
    },

    // =================================================
    // BRAND
    // =================================================

    brand: {
      type: String,
      required: true,
      trim: true,
    },

    // =================================================
    // PRICE
    // =================================================

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    // =================================================
    // STOCK
    // =================================================

    stock: {
      type: Number,
      required: true,
      default: 1,
      min: 0,
    },

    // =================================================
    // SIZES
    // =================================================

    sizes: {
      type: [String],
      default: [],
    },

    // =================================================
    // IMAGES
    // =================================================

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        public_id: {
          type: String,
          default: "",
        },
      },
    ],
  },

  {
    timestamps: true,
  }
);

// =====================================================
// PREVENT OVERWRITE MODEL ERROR
// =====================================================

const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

export default Product;