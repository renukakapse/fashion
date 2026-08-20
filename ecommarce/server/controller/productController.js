import Product from "../model/productModel.js";
import cloudinary from "../utils/cloudinary.js";
import streamifier from "streamifier";

// =====================================================
// UPLOAD IMAGE TO CLOUDINARY
// =====================================================

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream =
      cloudinary.uploader.upload_stream(
        {
          folder: "products",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

    streamifier
      .createReadStream(buffer)
      .pipe(stream);
  });
};

// =====================================================
// NORMALIZE PRODUCT TYPE
// =====================================================

const normalizeProductType = (value) => {
  if (!value) return "";

  const type = String(value)
    .trim()
    .toLowerCase();

  const typeMap = {
    "t-shirt": "T-Shirt",
    "tshirt": "T-Shirt",
    tshirts: "T-Shirt",

    shirt: "Shirt",
    shirts: "Shirt",

    hoodie: "Hoodies",
    hoodies: "Hoodies",

    jacket: "Jackets",
    jackets: "Jackets",

    pant: "Pants",
    pants: "Pants",

    jean: "Jeans",
    jeans: "Jeans",

    formal: "Formal",
    casual: "Casual",
    traditional: "Traditional",

    sweatshirt: "Sweatshirts",
    sweatshirts: "Sweatshirts",

    short: "Shorts",
    shorts: "Shorts",

    dress: "Dresses",
    dresses: "Dresses",

    top: "Tops",
    tops: "Tops",

    "party wear": "Party Wear",
    partywear: "Party Wear",
  };

  return typeMap[type] || value;
};

// =====================================================
// NORMALIZE CATEGORY
// =====================================================

const normalizeCategory = (value) => {
  if (!value) return "";

  const category = String(value)
    .trim()
    .toLowerCase();

  if (category === "men") {
    return "Men";
  }

  if (category === "women") {
    return "Women";
  }

  if (category === "kids") {
    return "Kids";
  }

  return value;
};

// =====================================================
// CREATE PRODUCT
// =====================================================

export const createProduct = async (req, res) => {
  try {
    console.log(
      "CREATE PRODUCT BODY:",
      req.body
    );

    console.log(
      "CREATE PRODUCT FILES:",
      req.files?.length || 0
    );

    let {
      pName,
      desc,
      category,
      productType,
      type,
      brand,
      price,
      stock,
      sizes,
    } = req.body;

    // =================================================
    // NORMALIZE
    // =================================================

    category =
      normalizeCategory(category);

    productType =
      normalizeProductType(productType);

    // =================================================
    // REQUIRED VALIDATION
    // =================================================

    if (!pName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required",
      });
    }

    if (!desc?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Description is required",
      });
    }

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!productType) {
      return res.status(400).json({
        success: false,
        message: "Product Type is required",
      });
    }

    if (!brand?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Brand is required",
      });
    }

    if (
      price === undefined ||
      price === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Price is required",
      });
    }

    if (
      stock === undefined ||
      stock === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Stock is required",
      });
    }

    // =================================================
    // CATEGORY VALIDATION
    // =================================================

    if (
      !["Men", "Women", "Kids"].includes(
        category
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Category must be Men, Women or Kids",
      });
    }

    // =================================================
    // KIDS TYPE
    // =================================================

    if (category === "Kids") {
      if (
        !["Boys", "Girls"].includes(type)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Kids product must be Boys or Girls",
        });
      }
    } else {
      type = "";
    }

    // =================================================
    // PRICE VALIDATION
    // =================================================

    if (
      Number.isNaN(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid price",
      });
    }

    // =================================================
    // STOCK VALIDATION
    // =================================================

    if (
      Number.isNaN(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock",
      });
    }

    // =================================================
    // DUPLICATE PRODUCT
    // =================================================

    const existingProduct =
      await Product.findOne({
        pName: pName.trim(),
      });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already exists",
      });
    }

    // =================================================
    // SIZES
    // =================================================

    let finalSizes = [];

    if (sizes) {
      if (Array.isArray(sizes)) {
        finalSizes = sizes;
      } else {
        finalSizes = [sizes];
      }
    }

    finalSizes = finalSizes
      .map((size) =>
        String(size).trim()
      )
      .filter(Boolean);

    // =================================================
    // IMAGES
    // =================================================

    let images = [];

    if (
      req.files &&
      req.files.length > 0
    ) {
      for (const file of req.files) {
        const result =
          await uploadToCloudinary(
            file.buffer
          );

        images.push({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    }

    // =================================================
    // CREATE PRODUCT
    // =================================================

    const newProduct =
      await Product.create({
        pName: pName.trim(),

        desc: desc.trim(),

        category,

        productType,

        type,

        brand: brand.trim(),

        price: Number(price),

        stock: Number(stock),

        sizes: finalSizes,

        images,
      });

    return res.status(201).json({
      success: true,
      message:
        "Product created successfully",

      product: newProduct,
    });
  } catch (error) {
    console.error(
      "CREATE PRODUCT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create product",
      error: error.message,
    });
  }
};

// =====================================================
// GET ALL PRODUCTS
// =====================================================

export const getallproduct = async (
  req,
  res
) => {
  try {
    const products =
      await Product.find({})
        .sort({
          createdAt: -1,
        })
        .lean();

    return res.status(200).json({
      success: true,

      count: products.length,

      products,
    });
  } catch (error) {
    console.error(
      "GET PRODUCTS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to fetch products",

      error: error.message,
    });
  }
};

// =====================================================
// GET PRODUCT BY ID
// =====================================================

export const getproductid = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const product =
      await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,

      product,
    });
  } catch (error) {
    console.error(
      "GET PRODUCT BY ID ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to fetch product",

      error: error.message,
    });
  }
};

// =====================================================
// UPDATE PRODUCT
// =====================================================

export const updateproduct = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    console.log(
      "UPDATE PRODUCT BODY:",
      req.body
    );

    const product =
      await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let {
      pName,
      desc,
      category,
      productType,
      type,
      brand,
      price,
      stock,
      sizes,
    } = req.body;

    // =================================================
    // NORMALIZE
    // =================================================

    category =
      normalizeCategory(category);

    productType =
      normalizeProductType(productType);

    // =================================================
    // VALIDATION
    // =================================================

    if (!pName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required",
      });
    }

    if (!desc?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Description is required",
      });
    }

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!productType) {
      return res.status(400).json({
        success: false,
        message:
          "Product Type is required",
      });
    }

    if (!brand?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Brand is required",
      });
    }

    // =================================================
    // CATEGORY
    // =================================================

    if (
      !["Men", "Women", "Kids"].includes(
        category
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Category must be Men, Women or Kids",
      });
    }

    // =================================================
    // KIDS TYPE
    // =================================================

    if (category === "Kids") {
      if (
        !["Boys", "Girls"].includes(type)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Kids product must be Boys or Girls",
        });
      }
    } else {
      type = "";
    }

    // =================================================
    // SIZES
    // =================================================

    let finalSizes = [];

    if (sizes) {
      if (Array.isArray(sizes)) {
        finalSizes = sizes;
      } else {
        finalSizes = [sizes];
      }
    }

    finalSizes = finalSizes
      .map((size) =>
        String(size).trim()
      )
      .filter(Boolean);

    // =================================================
    // UPDATE DATA
    // =================================================

    const updateData = {
      pName: pName.trim(),

      desc: desc.trim(),

      category,

      productType,

      type,

      brand: brand.trim(),

      price: Number(price),

      stock: Number(stock),

      sizes: finalSizes,
    };

    // =================================================
    // NEW IMAGES
    // =================================================

    if (
      req.files &&
      req.files.length > 0
    ) {
      // -----------------------------------------------
      // DELETE OLD IMAGES
      // -----------------------------------------------

      if (
        product.images &&
        product.images.length > 0
      ) {
        for (const image of product.images) {
          if (image.public_id) {
            try {
              await cloudinary.uploader.destroy(
                image.public_id
              );
            } catch (error) {
              console.log(
                "OLD IMAGE DELETE ERROR:",
                error.message
              );
            }
          }
        }
      }

      // -----------------------------------------------
      // UPLOAD NEW IMAGES
      // -----------------------------------------------

      const newImages = [];

      for (const file of req.files) {
        const result =
          await uploadToCloudinary(
            file.buffer
          );

        newImages.push({
          url: result.secure_url,

          public_id:
            result.public_id,
        });
      }

      updateData.images =
        newImages;
    }

    // =================================================
    // UPDATE DATABASE
    // =================================================

    const updatedProduct =
      await Product.findByIdAndUpdate(
        id,

        updateData,

        {
          new: true,
          runValidators: true,
        }
      );

    return res.status(200).json({
      success: true,

      message:
        "Product updated successfully",

      product: updatedProduct,
    });
  } catch (error) {
    console.error(
      "UPDATE PRODUCT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to update product",

      error: error.message,
    });
  }
};

// =====================================================
// DELETE PRODUCT
// =====================================================

export const deleteproduct = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const product =
      await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // =================================================
    // DELETE CLOUDINARY IMAGES
    // =================================================

    if (
      product.images &&
      product.images.length > 0
    ) {
      for (const image of product.images) {
        if (image.public_id) {
          try {
            await cloudinary.uploader.destroy(
              image.public_id
            );
          } catch (error) {
            console.log(
              "CLOUDINARY DELETE ERROR:",
              error.message
            );
          }
        }
      }
    }

    // =================================================
    // DELETE PRODUCT
    // =================================================

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,

      message:
        "Product deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE PRODUCT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to delete product",

      error: error.message,
    });
  }
};

// =====================================================
// LOW STOCK PRODUCTS
// =====================================================

export const getLowStockProducts =
  async (req, res) => {
    try {
      const products =
        await Product.find({
          stock: {
            $lt: 10,
          },
        }).sort({
          stock: 1,
        });

      return res.status(200).json({
        success: true,

        message:
          "Low stock products fetched successfully",

        count: products.length,

        products,
      });
    } catch (error) {
      console.error(
        "LOW STOCK ERROR:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to fetch stock data",

        error: error.message,
      });
    }
  };