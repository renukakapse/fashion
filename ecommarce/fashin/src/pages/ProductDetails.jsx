import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  // =====================================================
  // RENDER API
  // =====================================================

  const API =
    "https://fashion-3-w0ee.onrender.com/api/product";

  // =====================================================
  // GET PRODUCT
  // =====================================================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        console.log("PRODUCT ID:", id);

        const response = await axios.get(
          `${API}/getproductId/${id}`
        );

        console.log(
          "PRODUCT RESPONSE:",
          response.data
        );

        if (
          response.data?.success &&
          response.data?.product
        ) {
          setProduct(response.data.product);
        } else if (response.data?.product) {
          setProduct(response.data.product);
        } else {
          setError(
            response.data?.message ||
              "Product not found"
          );
        }
      } catch (err) {
        console.error(
          "GET PRODUCT ERROR:",
          err.response?.data ||
            err.message
        );

        setError(
          err.response?.data?.message ||
            "Unable to load product. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // =====================================================
  // CATEGORY
  // =====================================================

  const category = String(
    product?.category || ""
  )
    .trim()
    .toLowerCase();

  const productType = String(
    product?.productType || ""
  )
    .trim()
    .toLowerCase();

  const isKids =
    category === "kids" ||
    category === "kid";

  const isPantsOrJeans =
    productType === "pants" ||
    productType === "jeans" ||
    productType === "pant";

  // =====================================================
  // DEFAULT KIDS AGE OPTIONS
  // =====================================================

  const defaultAgeOptions = [
    "0-1 Years",
    "1-2 Years",
    "2-3 Years",
    "3-4 Years",
    "4-5 Years",
    "5-6 Years",
    "6-7 Years",
    "7-8 Years",
    "8-9 Years",
    "9-10 Years",
    "10-11 Years",
    "11-12 Years",
    "12-13 Years",
    "13-14 Years",
    "14-15 Years",
  ];

  // =====================================================
  // NORMAL SIZE OPTIONS
  // =====================================================

  const normalSizeOptions = [
    "S",
    "M",
    "L",
    "XL",
    "XXL",
  ];

  // =====================================================
  // PANT / JEANS SIZE OPTIONS
  // =====================================================

  const pantSizeOptions = [
    "28",
    "30",
    "32",
    "34",
    "36",
    "38",
  ];

  // =====================================================
  // DATABASE OPTIONS
  // =====================================================

  const availableOptions = Array.isArray(
    product?.sizes
  )
    ? product.sizes.filter(Boolean)
    : [];

  // =====================================================
  // KIDS AGE OPTIONS
  // =====================================================

  const kidsAgeOptions = isKids
    ? Array.isArray(product?.age)
      ? product.age.filter(Boolean)
      : product?.age
      ? [product.age]
      : availableOptions.length > 0
      ? availableOptions
      : defaultAgeOptions
    : [];

  // =====================================================
  // FINAL OPTIONS
  // =====================================================

  const productOptions = isKids
    ? kidsAgeOptions
    : isPantsOrJeans
    ? availableOptions.length > 0
      ? availableOptions
      : pantSizeOptions
    : availableOptions.length > 0
    ? availableOptions
    : normalSizeOptions;

  // =====================================================
  // OPTION TITLE
  // =====================================================

  const getOptionTitle = () => {
    if (isKids) {
      return "Select Age";
    }

    if (isPantsOrJeans) {
      return "Select Waist Size";
    }

    return "Select Size";
  };

  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (image) => {
    if (!image) {
      return null;
    }

    if (typeof image === "string") {
      return image;
    }

    return image?.url || null;
  };

  // =====================================================
  // MAIN IMAGE
  // =====================================================

  const mainImage =
    getImageUrl(product?.images?.[0]) ||
    product?.image ||
    "https://via.placeholder.com/600x700?text=No+Image";

  // =====================================================
  // QUANTITY
  // =====================================================

  const increaseQuantity = () => {
    if (
      product &&
      quantity < Number(product.stock)
    ) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // =====================================================
  // VALIDATE PRODUCT
  // =====================================================

  const validateProduct = () => {
    if (!product?._id) {
      alert("Product not found");
      return false;
    }

    if (Number(product.stock) <= 0) {
      alert("Product is out of stock");
      return false;
    }

    if (
      productOptions.length > 0 &&
      !selectedSize
    ) {
      alert(
        isKids
          ? "Please select an age"
          : isPantsOrJeans
          ? "Please select a waist size"
          : "Please select a size"
      );

      return false;
    }

    return true;
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = async () => {
    if (!validateProduct()) {
      return;
    }

    try {
      setAddingToCart(true);

      console.log("ADDING TO CART:", {
        productId: product._id,
        quantity,
        selectedSize,
      });

      const success = await addToCart(
        product._id,
        quantity,
        selectedSize
      );

      if (success) {
        alert(
          "Product added to cart successfully!"
        );

        navigate("/cart");
      }
    } catch (err) {
      console.error(
        "ADD TO CART ERROR:",
        err
      );

      alert(
        err?.response?.data?.message ||
          "Failed to add product to cart"
      );
    } finally {
      setAddingToCart(false);
    }
  };

  // =====================================================
  // BUY NOW
  // =====================================================

  const handleBuyNow = async () => {
    if (!validateProduct()) {
      return;
    }

    try {
      setAddingToCart(true);

      const success = await addToCart(
        product._id,
        quantity,
        selectedSize
      );

      if (success) {
        navigate("/checkout");
      }
    } catch (err) {
      console.error(
        "BUY NOW ERROR:",
        err
      );

      alert(
        err?.response?.data?.message ||
          "Unable to continue"
      );
    } finally {
      setAddingToCart(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse">
            🛍️
          </div>

          <p className="text-gray-500">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error || !product) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-5">
        <div className="text-center max-w-md">

          <div className="text-6xl mb-5">
            😕
          </div>

          <h1 className="text-3xl font-bold">
            Product Not Found
          </h1>

          <p className="text-gray-500 mt-3">
            {error ||
              "Unable to load product"}
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-black text-white px-7 py-3 rounded-xl font-semibold hover:bg-gray-800"
          >
            Back to Shop
          </Link>

        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        {/* =================================================
            BREADCRUMB
        ================================================= */}

        <div className="mb-6 text-sm text-gray-500">

          <div className="flex items-center gap-2 flex-wrap">

            <Link
              to="/"
              className="hover:text-black"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              to="/shop"
              className="hover:text-black"
            >
              Shop
            </Link>

            <span>/</span>

            <span className="text-black font-medium">
              {product.pName}
            </span>

          </div>

        </div>

        {/* =================================================
            PRODUCT
        ================================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

          {/* =================================================
              IMAGE
          ================================================= */}

          <div>

            <div className="bg-gray-50 rounded-2xl overflow-hidden">

              <img
                src={mainImage}
                alt={product.pName}
                className="w-full h-[450px] sm:h-[550px] lg:h-[650px] object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x700?text=No+Image";
                }}
              />

            </div>

            {/* OTHER IMAGES */}

            {Array.isArray(product.images) &&
              product.images.length > 1 && (

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-4">

                  {product.images.map(
                    (image, index) => {

                      const imageUrl =
                        getImageUrl(image);

                      return (
                        <div
                          key={index}
                          className="border rounded-xl overflow-hidden bg-gray-50"
                        >

                          <img
                            src={
                              imageUrl ||
                              "https://via.placeholder.com/150x150?text=No+Image"
                            }
                            alt={`${product.pName} ${
                              index + 1
                            }`}
                            className="w-full h-24 object-cover"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://via.placeholder.com/150x150?text=No+Image";
                            }}
                          />

                        </div>
                      );
                    }
                  )}

                </div>

              )}

          </div>

          {/* =================================================
              DETAILS
          ================================================= */}

          <div>

            {/* BRAND */}

            <p className="text-xs sm:text-sm uppercase tracking-widest text-yellow-600 font-bold">
              {product.brand || "Fashion"}
            </p>

            {/* NAME */}

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
              {product.pName}
            </h1>

            {/* CATEGORY */}

            <p className="text-gray-500 mt-4">
              Category:{" "}
              <span className="font-semibold text-gray-700">
                {product.category}
              </span>
            </p>

            {/* PRODUCT TYPE */}

            {product.productType && (
              <p className="text-gray-500 mt-2">
                Product Type:{" "}
                <span className="font-semibold text-gray-700">
                  {product.productType}
                </span>
              </p>
            )}

            {/* KIDS COLLECTION */}

            {isKids && product.type && (
              <p className="text-gray-500 mt-2">
                Collection:{" "}
                <span className="font-semibold text-gray-700">
                  {product.type}
                </span>
              </p>
            )}

            {/* KIDS AGE INFO */}

            {isKids && (
              <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-xl p-4">

                <p className="text-sm font-semibold text-yellow-800">
                  👶 Kids Age Group
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  Select the age suitable for
                  your child below.
                </p>

              </div>
            )}

            {/* PRICE */}

            <div className="mt-6">

              <span className="text-3xl sm:text-4xl font-bold">
                ₹{product.price || 0}
              </span>

            </div>

            {/* DESCRIPTION */}

            <div className="mt-7 border-t pt-6">

              <h2 className="font-bold text-lg mb-3">
                Product Description
              </h2>

              <p className="text-gray-600 leading-7">
                {product.desc ||
                  "No description available."}
              </p>

            </div>

            {/* STOCK */}

            <div className="mt-6">

              {Number(product.stock) > 0 ? (

                <p className="text-green-600 font-semibold">
                  ✓ In Stock ({product.stock} available)
                </p>

              ) : (

                <p className="text-red-600 font-semibold">
                  ✕ Out of Stock
                </p>

              )}

            </div>

            {/* =================================================
                SIZE / AGE
            ================================================= */}

            {Number(product.stock) > 0 &&
              productOptions.length > 0 && (

                <div className="mt-7">

                  <div className="flex items-center justify-between mb-3">

                    <h3 className="font-bold text-lg">
                      {getOptionTitle()}
                    </h3>

                    {selectedSize && (
                      <span className="text-sm text-gray-500">
                        Selected:{" "}
                        <b className="text-black">
                          {selectedSize}
                        </b>
                      </span>
                    )}

                  </div>

                  <div className="flex gap-2 sm:gap-3 flex-wrap">

                    {productOptions.map(
                      (option, index) => (

                        <button
                          key={`${option}-${index}`}
                          type="button"
                          onClick={() =>
                            setSelectedSize(
                              String(option)
                            )
                          }
                          className={`
                            px-4 sm:px-5
                            py-2.5 sm:py-3
                            min-w-[65px]
                            rounded-xl
                            border
                            font-bold
                            text-sm sm:text-base
                            transition
                            ${
                              String(
                                selectedSize
                              ) ===
                              String(option)
                                ? "bg-black text-white border-black"
                                : "bg-white text-black border-gray-300 hover:border-black"
                            }
                          `}
                        >
                          {option}
                        </button>

                      )
                    )}

                  </div>

                </div>

              )}

            {/* =================================================
                NO SIZE / AGE
            ================================================= */}

            {Number(product.stock) > 0 &&
              productOptions.length === 0 && (

                <p className="mt-6 text-red-500 font-medium">
                  No size/age information available.
                </p>

              )}

            {/* =================================================
                QUANTITY
            ================================================= */}

            {Number(product.stock) > 0 && (

              <div className="mt-7">

                <h3 className="font-bold mb-3">
                  Quantity
                </h3>

                <div className="flex items-center border border-gray-300 rounded-xl w-fit overflow-hidden">

                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="w-12 h-12 text-xl hover:bg-gray-100 disabled:opacity-30"
                  >
                    −
                  </button>

                  <span className="w-14 text-center font-bold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={
                      quantity >=
                      Number(product.stock)
                    }
                    className="w-12 h-12 text-xl hover:bg-gray-100 disabled:opacity-30"
                  >
                    +
                  </button>

                </div>

              </div>

            )}

            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-8">

              {/* ADD TO CART */}

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  Number(product.stock) <= 0 ||
                  addingToCart
                }
                className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                {addingToCart
                  ? "Adding to Cart..."
                  : Number(product.stock) <= 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              {/* BUY NOW */}

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={
                  Number(product.stock) <= 0 ||
                  addingToCart
                }
                className="w-full mt-3 border-2 border-black text-black py-4 rounded-xl font-bold text-lg hover:bg-black hover:text-white transition disabled:opacity-40"
              >
                Buy Now
              </button>

            </div>

            {/* CONTINUE SHOPPING */}

            <Link
              to="/shop"
              className="block text-center mt-6 text-gray-500 hover:text-black"
            >
              ← Continue Shopping
            </Link>

            {/* =================================================
                INFORMATION
            ================================================= */}

            <div className="mt-8 border-t pt-6 grid grid-cols-3 gap-3 text-center">

              <div>

                <div className="text-2xl">
                  🚚
                </div>

                <p className="text-xs mt-2 text-gray-500">
                  Fast Delivery
                </p>

              </div>

              <div>

                <div className="text-2xl">
                  🔄
                </div>

                <p className="text-xs mt-2 text-gray-500">
                  Easy Returns
                </p>

              </div>

              <div>

                <div className="text-2xl">
                  🔒
                </div>

                <p className="text-xs mt-2 text-gray-500">
                  Secure Payment
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;