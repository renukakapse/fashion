import Cart from "../model/cartModel.js";
import Product from "../model/productModel.js";

// ============================================
// ADD TO CART
// ============================================

export const addToCart = async (req, res) => {
  try {
    const {
      userId,
      productId,
      quantity = 1,
      selectedSize = "",
    } = req.body;

    console.log("ADD TO CART BODY:", req.body);

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const qty = Number(quantity);

    if (qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    if (product.stock < qty) {
      return res.status(400).json({
        success: false,
        message: "Product is out of stock",
      });
    }

    let cart = await Cart.findOne({ userId });

    // ========================================
    // CREATE NEW CART
    // ========================================

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [
          {
            productId,
            quantity: qty,
            selectedSize,
          },
        ],
      });

      await cart.populate("items.productId");

      return res.status(201).json({
        success: true,
        message: "Product added to cart",
        cart,
      });
    }

    // ========================================
    // FIND EXISTING PRODUCT + SIZE
    // ========================================

    const existingItem = cart.items.find(
      (item) =>
        item.productId.toString() ===
          productId.toString() &&
        item.selectedSize === selectedSize
    );

    if (existingItem) {
      const newQuantity =
        Number(existingItem.quantity) + qty;

      if (newQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock available",
        });
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        productId,
        quantity: qty,
        selectedSize,
      });
    }

    await cart.save();

    await cart.populate("items.productId");

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    console.error(
      "ADD TO CART ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================
// GET CART
// ============================================

export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const cart = await Cart.findOne({
      userId,
    }).populate("items.productId");

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: {
          userId,
          items: [],
        },
      });
    }

    return res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error(
      "GET CART ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================
// UPDATE QUANTITY
// ============================================

export const updateCartItemQuantity = async (
  req,
  res
) => {
  try {
    const {
      userId,
      productId,
      quantity,
      selectedSize = "",
    } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message:
          "User ID and Product ID are required",
      });
    }

    const qty = Number(quantity);

    if (qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity",
      });
    }

    const cart = await Cart.findOne({
      userId,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) =>
        item.productId.toString() ===
          productId.toString() &&
        item.selectedSize === selectedSize
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    const product =
      await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (qty > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock",
      });
    }

    item.quantity = qty;

    await cart.save();

    await cart.populate("items.productId");

    return res.status(200).json({
      success: true,
      message: "Cart quantity updated",
      cart,
    });
  } catch (error) {
    console.error(
      "UPDATE CART ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================
// REMOVE FROM CART
// ============================================

export const removeFromCart = async (
  req,
  res
) => {
  try {
    const {
      userId,
      productId,
      selectedSize = "",
    } = req.body;

    const cart = await Cart.findOne({
      userId,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) =>
        !(
          item.productId.toString() ===
            productId.toString() &&
          item.selectedSize === selectedSize
        )
    );

    await cart.save();

    await cart.populate("items.productId");

    return res.status(200).json({
      success: true,
      message: "Product removed from cart",
      cart,
    });
  } catch (error) {
    console.error(
      "REMOVE CART ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};