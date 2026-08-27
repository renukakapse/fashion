import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useCart } from "../context/CartContext";

function Shop() {
  // =====================================================
  // BACKEND API
  // =====================================================

  const API =
    "https://fashion-3-w0ee.onrender.com/api/product";

  // =====================================================
  // STATE
  // =====================================================

  const [allProducts, setAllProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedProductType, setSelectedProductType] =
    useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart, cartItems = [] } = useCart();

  const navigate = useNavigate();
  const location = useLocation();

  const { subcategory } = useParams();

  // =====================================================
  // NORMALIZE
  // =====================================================

  const normalize = (value) => {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[\s_-]+/g, "");
  };

  // =====================================================
  // URL CATEGORY + PRODUCT TYPE
  // =====================================================

  useEffect(() => {
    const path = location.pathname
      .toLowerCase()
      .replace(/\/+$/, "");

    // SHOP
    if (path === "/shop") {
      setSelectedCategory("All");
      setSelectedProductType("All");
      return;
    }

    // MEN
    if (path === "/men") {
      setSelectedCategory("Men");
      setSelectedProductType("All");
      return;
    }

    if (path.startsWith("/men/")) {
      setSelectedCategory("Men");

      setSelectedProductType(
        subcategory
          ? decodeURIComponent(subcategory)
          : "All"
      );

      return;
    }

    // WOMEN
    if (path === "/women") {
      setSelectedCategory("Women");
      setSelectedProductType("All");
      return;
    }

    if (path.startsWith("/women/")) {
      setSelectedCategory("Women");

      setSelectedProductType(
        subcategory
          ? decodeURIComponent(subcategory)
          : "All"
      );

      return;
    }

    // KIDS
    if (path === "/kids") {
      setSelectedCategory("Kids");
      setSelectedProductType("All");
      return;
    }

    if (path.startsWith("/kids/")) {
      setSelectedCategory("Kids");

      setSelectedProductType(
        subcategory
          ? decodeURIComponent(subcategory)
          : "All"
      );

      return;
    }

    setSelectedCategory("All");
    setSelectedProductType("All");
  }, [location.pathname, subcategory]);

  // =====================================================
  // GET ALL PRODUCTS
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const url = `${API}/getallproduct`;

        console.log("FETCHING PRODUCTS FROM:", url);

        const response = await axios.get(url);

        console.log(
          "PRODUCT API STATUS:",
          response.status
        );

        console.log(
          "PRODUCT API RESPONSE:",
          response.data
        );

        // -------------------------------------------------
        // RESPONSE FORMAT 1
        // {
        //   success: true,
        //   products: [...]
        // }
        // -------------------------------------------------

        if (
          response.data &&
          response.data.success === true &&
          Array.isArray(response.data.products)
        ) {
          setAllProducts(response.data.products);
          return;
        }

        // -------------------------------------------------
        // RESPONSE FORMAT 2
        // {
        //   products: [...]
        // }
        // -------------------------------------------------

        if (
          response.data &&
          Array.isArray(response.data.products)
        ) {
          setAllProducts(response.data.products);
          return;
        }

        // -------------------------------------------------
        // RESPONSE FORMAT 3
        // [...]
        // -------------------------------------------------

        if (Array.isArray(response.data)) {
          setAllProducts(response.data);
          return;
        }

        // -------------------------------------------------
        // NO PRODUCTS DATA
        // -------------------------------------------------

        setAllProducts([]);

        setError(
          "Products data not found from server."
        );
      } catch (err) {
        console.error(
          "PRODUCT API ERROR:",
          err
        );

        console.error(
          "ERROR RESPONSE:",
          err.response?.data
        );

        console.error(
          "ERROR STATUS:",
          err.response?.status
        );

        setAllProducts([]);

        if (err.response?.status === 404) {
          setError(
            "Product API not found. Please check backend route."
          );
        } else if (err.response?.status === 500) {
          setError(
            "Server error while loading products."
          );
        } else if (err.code === "ERR_NETWORK") {
          setError(
            "Unable to connect to backend server."
          );
        } else {
          setError(
            err.response?.data?.message ||
              "Unable to load products."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =====================================================
  // CATEGORY CHANGE
  // =====================================================

  const handleCategoryChange = (e) => {
    const value = e.target.value;

    if (value === "All") {
      navigate("/shop");
    } else if (value === "Men") {
      navigate("/men");
    } else if (value === "Women") {
      navigate("/women");
    } else if (value === "Kids") {
      navigate("/kids");
    }
  };

  // =====================================================
  // PRODUCTS OF SELECTED CATEGORY
  // =====================================================

  const categoryProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return allProducts;
    }

    return allProducts.filter((product) => {
      return (
        normalize(product.category) ===
        normalize(selectedCategory)
      );
    });
  }, [allProducts, selectedCategory]);

  // =====================================================
  // PRODUCT TYPE OPTIONS
  // =====================================================

  const productTypeOptions = useMemo(() => {
    const types = categoryProducts
      .map((product) =>
        String(product.productType || "").trim()
      )
      .filter(Boolean);

    const uniqueTypes = [...new Set(types)];

    return ["All", ...uniqueTypes];
  }, [categoryProducts]);

  // =====================================================
  // FINAL FILTER
  // =====================================================

  const filteredProducts = useMemo(() => {
    if (selectedProductType === "All") {
      return categoryProducts;
    }

    return categoryProducts.filter((product) => {
      return (
        normalize(product.productType) ===
        normalize(selectedProductType)
      );
    });
  }, [
    categoryProducts,
    selectedProductType,
  ]);

  // =====================================================
  // PRODUCT TYPE CHANGE
  // =====================================================

  const handleProductTypeChange = (e) => {
    const type = e.target.value;

    setSelectedProductType(type);

    if (type === "All") {
      if (selectedCategory === "All") {
        navigate("/shop");
      } else {
        navigate(
          `/${selectedCategory.toLowerCase()}`
        );
      }

      return;
    }

    if (selectedCategory === "All") {
      return;
    }

    navigate(
      `/${selectedCategory.toLowerCase()}/${encodeURIComponent(
        type
      )}`
    );
  };

  // =====================================================
  // CLEAR FILTER
  // =====================================================

  const clearFilter = () => {
    setSelectedProductType("All");

    if (selectedCategory === "All") {
      navigate("/shop");
    } else {
      navigate(
        `/${selectedCategory.toLowerCase()}`
      );
    }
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

      if (
        typeof firstImage === "object" &&
        firstImage?.url
      ) {
        return firstImage.url;
      }

      if (typeof firstImage === "string") {
        return firstImage;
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
      const cartId =
        cartProduct.productId?._id ||
        cartProduct.productId ||
        cartProduct._id ||
        cartProduct.id;

      return (
        String(cartId) ===
        String(productId)
      );
    });
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = async (product) => {
    try {
      await addToCart({
        ...product,
        id: product._id,
        title: product.pName,
        image: getProductImage(product),
        description: product.desc,
      });
    } catch (err) {
      console.error(
        "ADD TO CART ERROR:",
        err
      );
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-gray-500">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE TITLE
  // =====================================================

  const pageTitle =
    selectedCategory === "All"
      ? "All Products"
      : selectedProductType === "All"
      ? `${selectedCategory} Products`
      : `${selectedCategory} ${selectedProductType}`;

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* HEADER */}

        <div className="text-center mb-8 sm:mb-10">
          <p className="text-yellow-600 uppercase tracking-[0.25em] sm:tracking-[0.3em] font-semibold text-xs sm:text-sm">
            Discover Fashion
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Shop Our Collection
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Explore our latest fashion collection
          </p>
        </div>

        {/* FILTER BOX */}

        <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg mb-8 sm:mb-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">

            {/* CATEGORY */}

            <div>
              <label className="block font-semibold mb-2 text-sm sm:text-base">
                Search Category
              </label>

              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="All">
                  All
                </option>

                <option value="Men">
                  Men
                </option>

                <option value="Women">
                  Women
                </option>

                <option value="Kids">
                  Kids
                </option>
              </select>
            </div>

            {/* PRODUCT TYPE */}

            <div>
              <label className="block font-semibold mb-2 text-sm sm:text-base">
                Product Type
              </label>

              <select
                value={selectedProductType}
                onChange={handleProductTypeChange}
                className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-yellow-400"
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

          {selectedProductType !== "All" && (
            <button
              type="button"
              onClick={clearFilter}
              className="mt-5 text-red-500 font-semibold hover:text-red-700 text-sm sm:text-base"
            >
              ✕ Clear Product Type
            </button>
          )}
        </div>

        {/* PRODUCT TYPE BUTTONS */}

        <div className="mb-8 sm:mb-10">
          <h3 className="text-lg sm:text-xl font-bold mb-4">
            Shop By Product Type
          </h3>

          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-3">
            {productTypeOptions.map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    if (type === "All") {
                      clearFilter();
                    } else {
                      handleProductTypeChange({
                        target: {
                          value: type,
                        },
                      });
                    }
                  }}
                  className={`whitespace-nowrap px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border font-semibold text-sm sm:text-base transition ${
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

        {/* TITLE */}

        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-3">
          <div>
            <p className="text-sm text-gray-500">
              Category
            </p>

            <h2 className="text-xl sm:text-2xl font-bold">
              {pageTitle}
            </h2>
          </div>

          <p className="text-gray-600 text-sm sm:text-base">
            Showing{" "}
            <span className="font-bold text-black">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-8 text-center text-sm sm:text-base">
            {error}

            <button
              type="button"
              onClick={() =>
                window.location.reload()
              }
              className="block mx-auto mt-3 bg-black text-white px-5 py-2 rounded-lg"
            >
              Retry
            </button>
          </div>
        )}

        {/* PRODUCTS */}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">

            {filteredProducts.map(
              (product) => {
                const productId =
                  product._id;

                const productName =
                  product.pName ||
                  "Product";

                const productDescription =
                  product.desc ||
                  "No description available.";

                const productBrand =
                  product.brand || "";

                const productCategory =
                  product.category ||
                  "Fashion";

                const productImage =
                  getProductImage(product);

                const productAlreadyInCart =
                  isProductInCart(product);

                return (
                  <div
                    key={productId}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group"
                  >

                    {/* IMAGE */}

                    <Link
                      to={`/product/${productId}`}
                      className="block"
                    >
                      <div className="relative overflow-hidden">

                        <img
                          src={productImage}
                          alt={productName}
                          className="w-full h-[320px] sm:h-[350px] lg:h-[380px] object-cover group-hover:scale-105 transition duration-500"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://via.placeholder.com/500x600?text=No+Image";
                          }}
                        />

                        <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-black text-white text-[10px] sm:text-xs px-3 py-1.5 sm:py-2 rounded-full">
                          {productCategory}
                        </span>
                      </div>
                    </Link>

                    {/* CONTENT */}

                    <div className="p-4 sm:p-5">

                      {/* BRAND */}

                      {productBrand && (
                        <p className="text-xs text-yellow-600 font-bold uppercase tracking-widest truncate">
                          {productBrand}
                        </p>
                      )}

                      {/* NAME */}

                      <Link
                        to={`/product/${productId}`}
                      >
                        <h2 className="text-lg sm:text-xl font-bold mt-2 hover:text-yellow-500 transition line-clamp-1">
                          {productName}
                        </h2>
                      </Link>

                      {/* PRODUCT TYPE */}

                      {product.productType && (
                        <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold mt-2">
                          {product.productType}
                        </span>
                      )}

                      {/* KIDS TYPE */}

                      {normalize(product.category) ===
                        "kids" &&
                        product.type && (
                          <span className="inline-block bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold mt-2 ml-2">
                            {product.type}
                          </span>
                        )}

                      {/* DESCRIPTION */}

                      <p className="text-gray-500 text-sm mt-3 line-clamp-2">
                        {productDescription}
                      </p>

                      {/* PRICE */}

                      <p className="font-bold text-xl sm:text-2xl mt-4">
                        ₹{product.price}
                      </p>

                      {/* STOCK */}

                      <p className="text-sm mt-1">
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

                      {/* SIZE */}

                      {Array.isArray(product.sizes) &&
                        product.sizes.length > 0 && (
                          <div className="flex gap-2 mt-4 flex-wrap">
                            {product.sizes.map(
                              (
                                size,
                                index
                              ) => (
                                <span
                                  key={`${productId}-${size}-${index}`}
                                  className="border border-gray-300 px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-medium"
                                >
                                  {size}
                                </span>
                              )
                            )}
                          </div>
                        )}

                      {/* BUTTONS */}

                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-5">

                        {productAlreadyInCart ? (
                          <Link
                            to="/cart"
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-xl font-semibold text-sm sm:text-base"
                          >
                            Go to Cart
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled={
                              Number(
                                product.stock
                              ) <= 0
                            }
                            onClick={() =>
                              handleAddToCart(
                                product
                              )
                            }
                            className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed text-sm sm:text-base"
                          >
                            {Number(
                              product.stock
                            ) <= 0
                              ? "Out of Stock"
                              : "Add to Cart"}
                          </button>
                        )}

                        <Link
                          to={`/product/${productId}`}
                          className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-black text-center py-3 rounded-xl font-semibold text-sm sm:text-base"
                        >
                          View Details
                        </Link>

                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        ) : (
          /* NO PRODUCTS */

          <div className="bg-white rounded-2xl shadow-md text-center py-16 sm:py-20 px-5">

            <div className="text-5xl sm:text-6xl mb-5">
              🛍️
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              No products are available for this selection.
            </p>

            <button
              type="button"
              onClick={clearFilter}
              className="mt-6 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;