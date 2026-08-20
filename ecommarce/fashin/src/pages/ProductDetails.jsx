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
  // API
  // =====================================================

  const API = "http://localhost:5000/api/product";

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

        if (response.data?.success) {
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
            "Unable to load product"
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
  // QUANTITY
  // =====================================================

  const increaseQuantity = () => {
    if (
      product &&
      quantity < Number(product.stock)
    ) {
      setQuantity(
        (previous) => previous + 1
      );
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(
        (previous) => previous - 1
      );
    }
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = async () => {
    if (!product?._id) {
      alert("Product not found");
      return;
    }

    if (!selectedSize) {
      alert(
        String(product.category).toLowerCase() ===
          "kids"
          ? "Please select an age"
          : "Please select a size"
      );
      return;
    }

    if (Number(product.stock) <= 0) {
      alert("Product is out of stock");
      return;
    }

    try {
      setAddingToCart(true);

      console.log(
        "ADDING TO CART:",
        {
          productId: product._id,
          quantity,
          selectedSize,
        }
      );

      const success =
        await addToCart(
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
    } catch (error) {
      console.error(
        "ADD TO CART ERROR:",
        error
      );

      alert(
        error?.response?.data?.message ||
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
    if (!product?._id) {
      alert("Product not found");
      return;
    }

    if (!selectedSize) {
      alert(
        String(product.category).toLowerCase() ===
          "kids"
          ? "Please select an age"
          : "Please select a size"
      );
      return;
    }

    if (Number(product.stock) <= 0) {
      alert("Product is out of stock");
      return;
    }

    try {
      setAddingToCart(true);

      const success =
        await addToCart(
          product._id,
          quantity,
          selectedSize
        );

      if (success) {
        navigate("/checkout");
      }
    } catch (error) {
      console.error(
        "BUY NOW ERROR:",
        error
      );

      alert(
        error?.response?.data?.message ||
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
          <div className="animate-spin text-5xl sm:text-6xl mb-4">
            ⏳
          </div>

          <p className="text-gray-500 text-sm sm:text-base">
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

          <div className="text-5xl sm:text-6xl mb-5">
            😕
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            Product Not Found
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            {error ||
              "Unable to load product"}
          </p>

          <Link
            to="/shop"
            className="
              inline-block
              mt-7
              bg-black
              text-white
              px-6 sm:px-8
              py-3
              rounded-xl
              font-semibold
              hover:bg-gray-800
            "
          >
            Back to Shop
          </Link>

        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN IMAGE
  // =====================================================

  const mainImage =
    product?.images?.[0]?.url ||
    product?.images?.[0] ||
    product?.image ||
    "https://via.placeholder.com/600x700?text=No+Image";

  // =====================================================
  // SIZES FROM DATABASE
  // =====================================================

  const sizes = Array.isArray(product?.sizes)
    ? product.sizes
    : [];

  // =====================================================
  // CATEGORY CHECK
  // =====================================================

  const isKids =
    String(product.category || "")
      .trim()
      .toLowerCase() === "kids";

  const isPantsOrJeans =
    String(product.productType || "")
      .trim()
      .toLowerCase() === "pants" ||
    String(product.productType || "")
      .trim()
      .toLowerCase() === "jeans";

  // =====================================================
  // SIZE TITLE
  // =====================================================

  const getSizeTitle = () => {
    if (isKids) {
      return "Select Age";
    }

    if (isPantsOrJeans) {
      return "Select Waist Size";
    }

    return "Select Size";
  };

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">

        {/* =================================================
            BREADCRUMB
        ================================================= */}

        <div className="mb-6 sm:mb-8 text-xs sm:text-sm text-gray-500 overflow-hidden">

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">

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

            <span className="text-black font-medium truncate max-w-[180px] sm:max-w-none">
              {product.pName}
            </span>

          </div>

        </div>


        {/* =================================================
            PRODUCT
        ================================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16">

          {/* =================================================
              IMAGES
          ================================================= */}

          <div className="w-full">

            {/* MAIN IMAGE */}

            <div className="bg-gray-50 rounded-2xl overflow-hidden">

              <img
                src={mainImage}
                alt={product.pName}
                className="
                  w-full
                  h-[400px]
                  sm:h-[500px]
                  md:h-[600px]
                  lg:h-[650px]
                  object-cover
                "
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x700?text=No+Image";
                }}
              />

            </div>


            {/* OTHER IMAGES */}

            {Array.isArray(product.images) &&
              product.images.length > 1 && (

                <div className="
                  grid
                  grid-cols-4
                  sm:grid-cols-5
                  gap-2 sm:gap-3
                  mt-3 sm:mt-4
                ">

                  {product.images.map(
                    (image, index) => {

                      const imageUrl =
                        image?.url ||
                        image;

                      return (
                        <div
                          key={index}
                          className="
                            border
                            rounded-lg sm:rounded-xl
                            overflow-hidden
                            bg-gray-50
                          "
                        >

                          <img
                            src={imageUrl}
                            alt={`${product.pName} ${
                              index + 1
                            }`}
                            className="
                              w-full
                              h-20
                              sm:h-24
                              md:h-28
                              object-cover
                            "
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
              PRODUCT DETAILS
          ================================================= */}

          <div className="flex flex-col">

            {/* BRAND */}

            <p
              className="
                text-xs
                sm:text-sm
                uppercase
                tracking-[0.15em]
                sm:tracking-[0.2em]
                text-yellow-600
                font-bold
              "
            >
              {product.brand || "Fashion"}
            </p>


            {/* PRODUCT NAME */}

            <h1
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-bold
                mt-2 sm:mt-3
                leading-tight
              "
            >
              {product.pName}
            </h1>


            {/* CATEGORY */}

            <p className="text-gray-500 mt-3 text-sm sm:text-base">

              Category:{" "}

              <span className="font-medium text-gray-700">
                {product.category}
              </span>

            </p>


            {/* PRODUCT TYPE */}

            {product.productType && (
              <p className="text-gray-500 mt-2 text-sm sm:text-base">

                Product Type:{" "}

                <span className="font-medium text-gray-700">
                  {product.productType}
                </span>

              </p>
            )}


            {/* KIDS COLLECTION */}

            {isKids &&
              product.type && (
                <p className="text-gray-500 mt-2 text-sm sm:text-base">

                  Collection:{" "}

                  <span className="font-medium text-gray-700">
                    {product.type}
                  </span>

                </p>
              )}


            {/* PRICE */}

            <div className="mt-5 sm:mt-6">

              <span className="text-2xl sm:text-3xl md:text-4xl font-bold">
                ₹{product.price}
              </span>

            </div>


            {/* DESCRIPTION */}

            <div className="mt-6 sm:mt-8 border-t pt-5 sm:pt-6">

              <h2 className="text-base sm:text-lg font-bold mb-3">
                Product Description
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-6 sm:leading-7">
                {product.desc ||
                  "No description available."}
              </p>

            </div>


            {/* STOCK */}

            <div className="mt-5 sm:mt-6">

              {Number(product.stock) > 0 ? (

                <p className="text-green-600 font-semibold text-sm sm:text-base">
                  ✓ In Stock ({product.stock} available)
                </p>

              ) : (

                <p className="text-red-600 font-semibold text-sm sm:text-base">
                  ✕ Out of Stock
                </p>

              )}

            </div>


            {/* =================================================
                SIZE / AGE
            ================================================= */}

            {Number(product.stock) > 0 &&
              sizes.length > 0 && (

                <div className="mt-6 sm:mt-7">

                  <div
                    className="
                      flex
                      flex-col
                      sm:flex-row
                      sm:justify-between
                      sm:items-center
                      gap-2
                      mb-3
                    "
                  >

                    <h3 className="font-bold text-base sm:text-lg">
                      {getSizeTitle()}
                    </h3>

                    {selectedSize && (
                      <span className="text-xs sm:text-sm text-gray-500">

                        Selected:{" "}

                        <b className="text-black">
                          {selectedSize}
                        </b>

                      </span>
                    )}

                  </div>


                  <div className="flex gap-2 sm:gap-3 flex-wrap">

                    {sizes.map(
                      (size, index) => (

                        <button
                          key={`${size}-${index}`}
                          type="button"
                          onClick={() =>
                            setSelectedSize(size)
                          }
                          className={`
                            px-4
                            sm:px-5
                            py-2.5
                            sm:py-3
                            min-w-[60px]
                            sm:min-w-[70px]
                            rounded-lg
                            sm:rounded-xl
                            border
                            text-sm
                            sm:text-base
                            font-bold
                            transition

                            ${
                              selectedSize === size
                                ? "bg-black text-white border-black"
                                : "bg-white text-black border-gray-300 hover:border-black"
                            }
                          `}
                        >
                          {size}
                        </button>

                      )
                    )}

                  </div>

                </div>

              )}


            {/* =================================================
                NO SIZE
            ================================================= */}

            {Number(product.stock) > 0 &&
              sizes.length === 0 && (

                <p className="mt-5 sm:mt-6 text-red-500 font-medium text-sm sm:text-base">
                  No size information available.
                </p>

              )}


            {/* =================================================
                QUANTITY
            ================================================= */}

            {Number(product.stock) > 0 && (

              <div className="mt-6 sm:mt-7">

                <h3 className="font-bold mb-3 text-base sm:text-lg">
                  Quantity
                </h3>

                <div
                  className="
                    flex
                    items-center
                    border
                    border-gray-300
                    rounded-xl
                    w-fit
                    overflow-hidden
                  "
                >

                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="
                      w-11
                      h-11
                      sm:w-12
                      sm:h-12
                      text-xl
                      hover:bg-gray-100
                      disabled:opacity-30
                    "
                  >
                    −
                  </button>

                  <span
                    className="
                      w-12
                      sm:w-14
                      text-center
                      font-bold
                    "
                  >
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={
                      quantity >=
                      Number(product.stock)
                    }
                    className="
                      w-11
                      h-11
                      sm:w-12
                      sm:h-12
                      text-xl
                      hover:bg-gray-100
                      disabled:opacity-30
                    "
                  >
                    +
                  </button>

                </div>

              </div>

            )}


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-7 sm:mt-8">

              {/* ADD TO CART */}

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  Number(product.stock) <= 0 ||
                  addingToCart
                }
                className="
                  w-full
                  bg-black
                  text-white
                  py-3.5
                  sm:py-4
                  rounded-xl
                  font-bold
                  text-base
                  sm:text-lg
                  hover:bg-gray-800
                  disabled:bg-gray-400
                  disabled:cursor-not-allowed
                  transition
                "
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
                className="
                  w-full
                  mt-3
                  border-2
                  border-black
                  text-black
                  py-3.5
                  sm:py-4
                  rounded-xl
                  font-bold
                  text-base
                  sm:text-lg
                  hover:bg-black
                  hover:text-white
                  transition
                  disabled:opacity-40
                "
              >
                Buy Now
              </button>

            </div>


            {/* CONTINUE SHOPPING */}

            <Link
              to="/shop"
              className="
                text-center
                mt-5 sm:mt-6
                text-gray-500
                hover:text-black
                text-sm sm:text-base
              "
            >
              ← Continue Shopping
            </Link>


            {/* =================================================
                INFORMATION
            ================================================= */}

            <div
              className="
                mt-7
                sm:mt-8
                border-t
                pt-5
                sm:pt-6
                grid
                grid-cols-3
                gap-2
                sm:gap-4
                text-center
              "
            >

              <div>

                <div className="text-xl sm:text-2xl">
                  🚚
                </div>

                <p className="text-[10px] sm:text-xs mt-2 text-gray-500">
                  Fast Delivery
                </p>

              </div>


              <div>

                <div className="text-xl sm:text-2xl">
                  🔄
                </div>

                <p className="text-[10px] sm:text-xs mt-2 text-gray-500">
                  Easy Returns
                </p>

              </div>


              <div>

                <div className="text-xl sm:text-2xl">
                  🔒
                </div>

                <p className="text-[10px] sm:text-xs mt-2 text-gray-500">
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