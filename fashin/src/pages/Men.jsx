import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Men() {
  // =====================================================
  // STATE
  // =====================================================

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProductType, setSelectedProductType] =
    useState("All");

  const { addToCart, cartItems = [] } = useCart();

  // =====================================================
  // API
  // =====================================================

  const API = "http://localhost:5000/api/product";

  // =====================================================
  // GET ALL PRODUCTS
  // =====================================================

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `${API}/getallproduct`
        );

        console.log("MEN PRODUCT API:", response.data);

        if (
          response.data?.success &&
          Array.isArray(response.data.products)
        ) {
          setAllProducts(response.data.products);
        } else if (Array.isArray(response.data)) {
          setAllProducts(response.data);
        } else {
          setAllProducts([]);
        }
      } catch (error) {
        console.error(
          "MEN PRODUCTS ERROR:",
          error.response?.data || error.message
        );

        setAllProducts([]);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // =====================================================
  // ONLY MEN PRODUCTS
  // =====================================================

  const menProducts = useMemo(() => {
    return allProducts.filter((product) => {
      return (
        String(product.category || "")
          .trim()
          .toLowerCase() === "men"
      );
    });
  }, [allProducts]);

  // =====================================================
  // PRODUCT TYPE OPTIONS
  // =====================================================

  const productTypeOptions = useMemo(() => {
    const types = menProducts
      .map((product) =>
        String(product.productType || "").trim()
      )
      .filter(Boolean);

    const uniqueTypes = [...new Set(types)];

    return ["All", ...uniqueTypes];
  }, [menProducts]);

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = useMemo(() => {
    const search = searchTerm
      .trim()
      .toLowerCase();

    return menProducts.filter((product) => {
      const productName = String(
        product.pName || ""
      ).toLowerCase();

      const brand = String(
        product.brand || ""
      ).toLowerCase();

      const productType = String(
        product.productType || ""
      ).toLowerCase();

      const description = String(
        product.desc || ""
      ).toLowerCase();

      const matchesSearch =
        search === "" ||
        productName.includes(search) ||
        brand.includes(search) ||
        productType.includes(search) ||
        description.includes(search);

      const matchesProductType =
        selectedProductType === "All" ||
        String(product.productType || "")
          .trim()
          .toLowerCase() ===
          selectedProductType.trim().toLowerCase();

      return (
        matchesSearch &&
        matchesProductType
      );
    });
  }, [
    menProducts,
    searchTerm,
    selectedProductType,
  ]);

  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedProductType("All");
  };

  // =====================================================
  // PRODUCT IMAGE
  // =====================================================

  const getProductImage = (product) => {
    if (
      Array.isArray(product.images) &&
      product.images.length > 0
    ) {
      const firstImage = product.images[0];

      if (typeof firstImage === "string") {
        return firstImage;
      }

      if (firstImage?.url) {
        return firstImage.url;
      }
    }

    if (product.image) {
      return product.image;
    }

    return "https://via.placeholder.com/500x600?text=No+Image";
  };

  // =====================================================
  // CART CHECK
  // =====================================================

  const isProductInCart = (product) => {
    const productId =
      product._id || product.id;

    return cartItems.some((cartProduct) => {
      const cartProductId =
        cartProduct.productId?._id ||
        cartProduct.productId ||
        cartProduct._id ||
        cartProduct.id;

      return (
        String(cartProductId) ===
        String(productId)
      );
    });
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl sm:text-6xl mb-4">
            🛍️
          </div>

          <h2 className="text-xl sm:text-2xl font-bold">
            Loading Men's Collection...
          </h2>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Please wait...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-50">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[500px] sm:min-h-[550px] lg:min-h-[600px] overflow-hidden bg-black text-white">

        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
          alt="Men's Fashion"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-36 flex items-center min-h-[500px] sm:min-h-[550px] lg:min-h-[600px]">

          <div className="w-full max-w-3xl">

            <p className="text-yellow-400 uppercase tracking-[0.2em] sm:tracking-[0.3em] font-semibold text-xs sm:text-sm">
              Men's Collection
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-4 leading-tight">
              Men's Fashion
            </h1>

            <p className="text-gray-200 max-w-xl mt-5 sm:mt-6 text-base sm:text-lg md:text-xl leading-relaxed">
              Discover shirts, T-shirts, jeans,
              pants, jackets and more premium
              men's fashion.
            </p>

            <button
              onClick={clearFilters}
              className="mt-7 sm:mt-8 bg-yellow-400 text-black px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-yellow-300 transition"
            >
              Shop All Men's Products
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">

        {/* =====================================================
            HEADING
        ===================================================== */}

        <div className="text-center mb-8 sm:mb-10">

          <p className="text-yellow-500 uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm font-semibold">
            Latest Styles
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            Men's Collection
          </h2>

          <p className="text-gray-500 mt-3 sm:mt-4 text-sm sm:text-base">
            Explore all men's products by product type.
          </p>

        </div>


        {/* =====================================================
            FILTER BOX
        ===================================================== */}

        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">

            {/* SEARCH */}

            <div>

              <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                Search Product
              </label>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                placeholder="Search shirt, jeans, brand..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-yellow-400"
              />

            </div>


            {/* PRODUCT TYPE */}

            <div>

              <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                Product Type
              </label>

              <select
                value={selectedProductType}
                onChange={(e) =>
                  setSelectedProductType(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm sm:text-base bg-white outline-none focus:ring-2 focus:ring-yellow-400"
              >

                {productTypeOptions.map(
                  (type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  )
                )}

              </select>

            </div>

          </div>


          {/* CLEAR */}

          {(searchTerm ||
            selectedProductType !== "All") && (

            <button
              onClick={clearFilters}
              className="mt-5 text-red-500 font-semibold hover:text-red-700 text-sm sm:text-base"
            >
              ✕ Clear Filters
            </button>

          )}

        </div>


        {/* =====================================================
            PRODUCT TYPE BUTTONS
        ===================================================== */}

        <div className="mb-8 sm:mb-10">

          <h3 className="text-lg sm:text-xl font-bold mb-4">
            Shop By Product Type
          </h3>

          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3 scrollbar-hide">

            {productTypeOptions.map(
              (type) => (

                <button
                  key={type}
                  onClick={() =>
                    setSelectedProductType(
                      type
                    )
                  }
                  className={`whitespace-nowrap flex-shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-sm sm:text-base font-semibold transition ${
                    selectedProductType === type
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-300 hover:border-black"
                  }`}
                >
                  {type}
                </button>

              )
            )}

          </div>

        </div>


        {/* =====================================================
            RESULT
        ===================================================== */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-7">

          <div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">

              {selectedProductType === "All"
                ? "All Men's Products"
                : `Men's ${selectedProductType}`}

            </h3>

            <p className="text-gray-500 mt-1 text-sm sm:text-base">
              {filteredProducts.length} products found
            </p>

          </div>

          <div className="self-start sm:self-auto bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm">
            Category: Men
          </div>

        </div>


        {/* =====================================================
            PRODUCTS
        ===================================================== */}

        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">

            {filteredProducts.map(
              (product) => {

                const productId =
                  product._id;

                const image =
                  getProductImage(product);

                const alreadyInCart =
                  isProductInCart(product);

                return (

                  <div
                    key={productId}
                    className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300"
                  >

                    {/* IMAGE */}

                    <Link
                      to={`/product/${productId}`}
                      className="block relative overflow-hidden"
                    >

                      <img
                        src={image}
                        alt={
                          product.pName ||
                          "Men Product"
                        }
                        className="w-full h-72 xs:h-64 sm:h-72 md:h-80 lg:h-80 object-cover group-hover:scale-105 transition duration-500"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://via.placeholder.com/500x600?text=No+Image";
                        }}
                      />

                      <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-black text-white px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold">
                        MEN
                      </span>

                    </Link>


                    {/* DETAILS */}

                    <div className="p-4 sm:p-5">

                      {/* BRAND */}

                      <p className="text-[10px] sm:text-xs uppercase tracking-widest text-yellow-600 font-bold truncate">
                        {product.brand ||
                          "Premium Brand"}
                      </p>


                      {/* NAME */}

                      <Link
                        to={`/product/${productId}`}
                      >

                        <h2 className="text-base sm:text-lg font-bold mt-2 hover:text-yellow-500 transition line-clamp-1">
                          {product.pName}
                        </h2>

                      </Link>


                      {/* PRODUCT TYPE */}

                      <div className="mt-2">

                        <span className="inline-block bg-purple-100 text-purple-700 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold">
                          {product.productType ||
                            "Product"}
                        </span>

                      </div>


                      {/* DESCRIPTION */}

                      <p className="text-xs sm:text-sm text-gray-500 mt-3 line-clamp-2 min-h-[32px]">
                        {product.desc ||
                          "No description available."}
                      </p>


                      {/* PRICE */}

                      <p className="text-xl sm:text-2xl font-bold mt-4">
                        ₹{product.price}
                      </p>


                      {/* STOCK */}

                      <p className="text-xs sm:text-sm mt-2">

                        {Number(product.stock) > 0 ? (

                          <span className="text-green-600 font-semibold">
                            ✓ In Stock ({product.stock})
                          </span>

                        ) : (

                          <span className="text-red-600 font-semibold">
                            ✕ Out of Stock
                          </span>

                        )}

                      </p>


                      {/* SIZES */}

                      {Array.isArray(
                        product.sizes
                      ) &&
                        product.sizes.length > 0 && (

                          <div className="flex gap-1.5 sm:gap-2 flex-wrap mt-3">

                            {product.sizes.map(
                              (size, index) => (

                                <span
                                  key={`${productId}-${size}-${index}`}
                                  className="border border-gray-300 px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-semibold"
                                >
                                  {size}
                                </span>

                              )
                            )}

                          </div>

                        )}


                      {/* BUTTONS */}

                      <div className="flex flex-col sm:flex-row gap-2 mt-5">

                        {alreadyInCart ? (

                          <Link
                            to="/cart"
                            className="flex-1 bg-green-600 text-white text-center py-2.5 sm:py-3 rounded-xl font-semibold hover:bg-green-700 transition text-sm sm:text-base"
                          >
                            Go to Cart
                          </Link>

                        ) : (

                          <button
                            disabled={
                              Number(product.stock) <= 0
                            }
                            onClick={() =>
                              addToCart(product)
                            }
                            className="flex-1 bg-black text-white py-2.5 sm:py-3 rounded-xl font-semibold hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm sm:text-base"
                          >
                            {Number(product.stock) <= 0
                              ? "Out of Stock"
                              : "Add to Cart"}
                          </button>

                        )}

                        <Link
                          to={`/product/${productId}`}
                          className="sm:px-4 py-2.5 sm:py-3 bg-yellow-400 rounded-xl font-semibold hover:bg-yellow-300 transition text-center text-sm sm:text-base"
                        >
                          View
                        </Link>

                      </div>

                    </div>

                  </div>

                );
              }
            )}

          </div>

        ) : (

          /* =====================================================
              NO PRODUCTS
          ===================================================== */

          <div className="bg-white rounded-2xl shadow-md text-center py-16 sm:py-20 px-4">

            <div className="text-5xl sm:text-6xl mb-5">
              🛍️
            </div>

            <h2 className="text-xl sm:text-2xl font-bold">
              No Men's Products Found
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Try another Product Type.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-black text-white px-5 sm:px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 text-sm sm:text-base"
            >
              View All Men's Products
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Men;