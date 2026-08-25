import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Women() {
  // =====================================================
  // API
  // =====================================================

  const API = "http://localhost:5000/api/product";

  // =====================================================
  // STATE
  // =====================================================

  const [allProducts, setAllProducts] = useState([]);
  const [womenBanner, setWomenBanner] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProductType, setSelectedProductType] =
    useState("All");
  const [selectedBrand, setSelectedBrand] =
    useState("All");
  const [sortOption, setSortOption] =
    useState("default");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart, cartItems = [] } = useCart();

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
  // GET PRODUCT IMAGE
  // =====================================================

  const getProductImage = (product) => {
    if (
      Array.isArray(product?.images) &&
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

    if (product?.image) {
      return product.image;
    }

    return "https://via.placeholder.com/600x700?text=No+Image";
  };

  // =====================================================
  // FETCH PRODUCTS + BANNER
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API}/getallproduct`
        );

        console.log(
          "WOMEN PRODUCT RESPONSE:",
          response.data
        );

        if (
          response.data?.success &&
          Array.isArray(response.data.products)
        ) {
          setAllProducts(response.data.products);
        } else if (Array.isArray(response.data)) {
          setAllProducts(response.data);
        } else {
          setAllProducts([]);
          setError("Products data not found.");
        }
      } catch (err) {
        console.error(
          "WOMEN PRODUCTS ERROR:",
          err.response?.data || err.message
        );

        setError(
          err.response?.data?.message ||
            "Unable to load women's products."
        );

        setAllProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =====================================================
  // WOMEN BANNER
  // =====================================================

  useEffect(() => {
    axios
      .get("http://localhost:5000/womenCollection")
      .then((response) => {
        setWomenBanner(response.data);
      })
      .catch((error) => {
        console.log(
          "Women banner fetch error:",
          error
        );
      });
  }, []);

  // =====================================================
  // WOMEN PRODUCTS ONLY
  // =====================================================

  const womenProducts = useMemo(() => {
    return allProducts.filter((product) => {
      return (
        normalize(product.category) === "women"
      );
    });
  }, [allProducts]);

  // =====================================================
  // PRODUCT TYPES
  // =====================================================

  const productTypeOptions = useMemo(() => {
    const types = womenProducts
      .map((product) =>
        String(product.productType || "").trim()
      )
      .filter(Boolean);

    const uniqueTypes = [
      ...new Set(types),
    ];

    return ["All", ...uniqueTypes];
  }, [womenProducts]);

  // =====================================================
  // BRANDS
  // =====================================================

  const brands = useMemo(() => {
    const brandList = womenProducts
      .map((product) =>
        String(product.brand || "").trim()
      )
      .filter(Boolean);

    return [
      "All",
      ...new Set(brandList),
    ];
  }, [womenProducts]);

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = useMemo(() => {
    let products = [...womenProducts];

    // ---------------------------------------------------
    // SEARCH
    // ---------------------------------------------------

    if (searchTerm.trim() !== "") {
      const search = normalize(searchTerm);

      products = products.filter((product) => {
        const name = normalize(product.pName);
        const brand = normalize(product.brand);
        const type = normalize(product.productType);
        const category = normalize(product.category);

        return (
          name.includes(search) ||
          brand.includes(search) ||
          type.includes(search) ||
          category.includes(search)
        );
      });
    }

    // ---------------------------------------------------
    // PRODUCT TYPE
    // ---------------------------------------------------

    if (selectedProductType !== "All") {
      products = products.filter((product) => {
        return (
          normalize(product.productType) ===
          normalize(selectedProductType)
        );
      });
    }

    // ---------------------------------------------------
    // BRAND
    // ---------------------------------------------------

    if (selectedBrand !== "All") {
      products = products.filter(
        (product) =>
          String(product.brand || "").trim() ===
          selectedBrand
      );
    }

    // ---------------------------------------------------
    // SORT
    // ---------------------------------------------------

    if (sortOption === "lowToHigh") {
      products.sort(
        (a, b) =>
          Number(a.price || 0) -
          Number(b.price || 0)
      );
    }

    if (sortOption === "highToLow") {
      products.sort(
        (a, b) =>
          Number(b.price || 0) -
          Number(a.price || 0)
      );
    }

    if (sortOption === "nameAZ") {
      products.sort((a, b) =>
        String(a.pName || "").localeCompare(
          String(b.pName || "")
        )
      );
    }

    return products;
  }, [
    womenProducts,
    searchTerm,
    selectedProductType,
    selectedBrand,
    sortOption,
  ]);

  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedProductType("All");
    setSelectedBrand("All");
    setSortOption("default");
  };

  // =====================================================
  // CATEGORY CLICK
  // =====================================================

  const handleProductTypeClick = (type) => {
    setSelectedProductType(type);

    window.scrollTo({
      top: 650,
      behavior: "smooth",
    });
  };

  // =====================================================
  // CART CHECK
  // =====================================================

  const isProductInCart = (product) => {
    const productId =
      product?._id || product?.id;

    return cartItems.some((cartProduct) => {
      const cartId =
        cartProduct?.productId?._id ||
        cartProduct?.productId ||
        cartProduct?._id ||
        cartProduct?.id;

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
      const productId =
        product?._id || product?.id;

      if (!productId) {
        alert("Product ID not found");
        return;
      }

      if (Number(product.stock) <= 0) {
        alert("Product is out of stock");
        return;
      }

      // ProductDetails मध्ये size/age select करण्यासाठी
      // पाठवणे जास्त योग्य आहे.
      if (
        Array.isArray(product.sizes) &&
        product.sizes.length > 0
      ) {
        window.location.href =
          `/product/${productId}`;
        return;
      }

      const success = await addToCart(
        productId,
        1,
        ""
      );

      if (success) {
        alert(
          "Product added to cart successfully!"
        );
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
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">

          <div
            className="
              w-14
              h-14
              border-4
              border-yellow-400
              border-t-transparent
              rounded-full
              animate-spin
              mx-auto
            "
          />

          <p className="mt-4 text-gray-500">
            Loading women's products...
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

      {/* =================================================
          WOMEN HERO
      ================================================= */}

      <section
        className="
          relative
          min-h-[500px]
          md:min-h-[600px]
          overflow-hidden
          text-white
        "
      >

        {/* BACKGROUND */}

        <div className="absolute inset-0">

          <img
            src={
              womenBanner?.image ||
              "https://images.unsplash.com/photo-1483985988355-763728e1935b"
            }
            alt="Women's Collection"
            className="
              w-full
              h-full
              object-cover
            "
          />

        </div>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/50" />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black/80
            via-black/40
            to-transparent
          "
        />

        {/* CONTENT */}

        <div
          className="
            relative
            z-10
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
            lg:px-10
            py-24
            md:py-32
            flex
            items-center
            min-h-[500px]
            md:min-h-[600px]
          "
        >

          <div className="max-w-2xl">

            <p
              className="
                uppercase
                tracking-[0.25em]
                md:tracking-[0.3em]
                text-yellow-400
                text-xs
                md:text-sm
                font-semibold
                mb-4
              "
            >
              {womenBanner?.title ||
                "Women's Collection"}
            </p>

            <h1
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                font-bold
                leading-tight
              "
            >
              {womenBanner?.subtitle ||
                "Style That Speaks For You"}
            </h1>

            <p
              className="
                mt-5
                md:mt-6
                text-gray-200
                text-sm
                sm:text-base
                md:text-lg
                leading-relaxed
                max-w-xl
              "
            >
              {womenBanner?.description ||
                "Explore elegant, modern and timeless women's fashion for every occasion."}
            </p>

            <div
              className="
                flex
                flex-col
                sm:flex-row
                flex-wrap
                gap-3
                sm:gap-4
                mt-8
                md:mt-9
              "
            >

              <button
                onClick={() =>
                  handleProductTypeClick("All")
                }
                className="
                  bg-yellow-400
                  text-black
                  px-6
                  md:px-7
                  py-3
                  md:py-3.5
                  rounded-xl
                  font-bold
                  hover:bg-yellow-300
                  hover:-translate-y-1
                  transition
                "
              >
                Shop Women's Collection
              </button>

              <button
                onClick={() =>
                  handleProductTypeClick("Dresses")
                }
                className="
                  border
                  border-white
                  px-6
                  md:px-7
                  py-3
                  md:py-3.5
                  rounded-xl
                  font-semibold
                  hover:bg-white
                  hover:text-black
                  transition
                "
              >
                Explore Dresses
              </button>

            </div>

          </div>

        </div>

        {/* CURVE */}

        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            h-8
            md:h-10
            bg-gray-50
            rounded-t-[50%]
          "
        />

      </section>

      {/* =================================================
          CONTENT
      ================================================= */}

      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-10
          md:py-14
        "
      >

        {/* HEADING */}

        <div className="text-center mb-8 md:mb-10">

          <p
            className="
              text-yellow-500
              font-semibold
              uppercase
              tracking-[0.2em]
              md:tracking-[0.25em]
              text-xs
              md:text-sm
            "
          >
            Latest Styles
          </p>

          <h2
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-bold
              mt-3
            "
          >
            Women's Fashion
          </h2>

          <p
            className="
              text-gray-500
              mt-3
              md:mt-4
              max-w-2xl
              mx-auto
              text-sm
              md:text-base
            "
          >
            Discover beautiful styles for everyday
            wear, parties and special occasions.
          </p>

        </div>

        {/* =================================================
            FILTER BOX
        ================================================= */}

        <div
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-4
            sm:p-5
            md:p-6
            mb-8
          "
        >

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-4
            "
          >

            {/* SEARCH */}

            <div>
              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-600
                  mb-2
                "
              >
                Search
              </label>

              <input
                type="text"
                placeholder="Search women's products..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                className="
                  w-full
                  p-3.5
                  border
                  border-gray-300
                  rounded-xl
                  outline-none
                  focus:ring-2
                  focus:ring-yellow-400
                "
              />
            </div>

            {/* PRODUCT TYPE */}

            <div>
              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-600
                  mb-2
                "
              >
                Product Type
              </label>

              <select
                value={selectedProductType}
                onChange={(event) =>
                  setSelectedProductType(
                    event.target.value
                  )
                }
                className="
                  w-full
                  p-3.5
                  border
                  border-gray-300
                  rounded-xl
                  outline-none
                  bg-white
                  focus:ring-2
                  focus:ring-yellow-400
                "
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

            {/* BRAND */}

            <div>
              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-600
                  mb-2
                "
              >
                Brand
              </label>

              <select
                value={selectedBrand}
                onChange={(event) =>
                  setSelectedBrand(
                    event.target.value
                  )
                }
                className="
                  w-full
                  p-3.5
                  border
                  border-gray-300
                  rounded-xl
                  outline-none
                  bg-white
                  focus:ring-2
                  focus:ring-yellow-400
                "
              >
                {brands.map((brand) => (
                  <option
                    key={brand}
                    value={brand}
                  >
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* SORT */}

            <div>
              <label
                className="
                  block
                  text-sm
                  font-semibold
                  text-gray-600
                  mb-2
                "
              >
                Sort By
              </label>

              <select
                value={sortOption}
                onChange={(event) =>
                  setSortOption(
                    event.target.value
                  )
                }
                className="
                  w-full
                  p-3.5
                  border
                  border-gray-300
                  rounded-xl
                  outline-none
                  bg-white
                  focus:ring-2
                  focus:ring-yellow-400
                "
              >
                <option value="default">
                  Recommended
                </option>

                <option value="lowToHigh">
                  Price: Low to High
                </option>

                <option value="highToLow">
                  Price: High to Low
                </option>

                <option value="nameAZ">
                  Name: A to Z
                </option>
              </select>
            </div>

          </div>

          {/* CLEAR */}

          {(searchTerm ||
            selectedProductType !== "All" ||
            selectedBrand !== "All" ||
            sortOption !== "default") && (
            <div className="mt-5">

              <button
                onClick={clearFilters}
                className="
                  text-sm
                  font-semibold
                  text-red-500
                  hover:text-red-700
                "
              >
                ✕ Clear All Filters
              </button>

            </div>
          )}

        </div>

        {/* =================================================
            PRODUCT TYPE BUTTONS
        ================================================= */}

        <div className="mb-8 md:mb-10">

          <h3
            className="
              text-xl
              md:text-2xl
              font-bold
              mb-4
            "
          >
            Shop By Product Type
          </h3>

          <div
            className="
              flex
              gap-3
              overflow-x-auto
              pb-3
              scrollbar-hide
            "
          >

            {productTypeOptions.map(
              (type) => (
                <button
                  key={type}
                  onClick={() =>
                    handleProductTypeClick(type)
                  }
                  className={`
                    whitespace-nowrap
                    px-5
                    py-2.5
                    rounded-full
                    border
                    font-semibold
                    transition
                    ${
                      selectedProductType === type
                        ? "bg-black text-white border-black shadow-lg"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black"
                    }
                  `}
                >
                  {type}
                </button>
              )
            )}

          </div>

        </div>

        {/* =================================================
            RESULT HEADER
        ================================================= */}

        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:justify-between
            sm:items-center
            gap-3
            mb-7
          "
        >

          <div>

            <h3
              className="
                text-2xl
                md:text-3xl
                font-bold
              "
            >
              {selectedProductType === "All"
                ? "All Women's Products"
                : `Women's ${selectedProductType}`}
            </h3>

            <p className="text-gray-500 mt-1">
              {filteredProducts.length} products
              found
            </p>

          </div>

          {selectedBrand !== "All" && (
            <div
              className="
                bg-yellow-100
                text-yellow-800
                px-4
                py-2
                rounded-full
                text-sm
                font-semibold
                w-fit
              "
            >
              Brand: {selectedBrand}
            </div>
          )}

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="
              bg-red-50
              border
              border-red-200
              text-red-600
              p-4
              rounded-xl
              mb-8
              text-center
            "
          >
            {error}
          </div>
        )}

        {/* =================================================
            PRODUCTS
        ================================================= */}

        {filteredProducts.length > 0 ? (

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-5
              md:gap-6
            "
          >

            {filteredProducts.map(
              (productItem) => {

                const productId =
                  productItem?._id ||
                  productItem?.id;

                const productName =
                  productItem?.pName ||
                  "Product";

                const productImage =
                  getProductImage(productItem);

                const productBrand =
                  productItem?.brand ||
                  "Premium Brand";

                const productType =
                  productItem?.productType ||
                  "";

                const productAlreadyInCart =
                  isProductInCart(productItem);

                return (
                  <div
                    key={productId}
                    className="
                      group
                      bg-white
                      rounded-2xl
                      overflow-hidden
                      shadow-md
                      hover:shadow-2xl
                      transition
                      duration-300
                    "
                  >

                    {/* IMAGE */}

                    <Link
                      to={`/product/${productId}`}
                      className="
                        block
                        relative
                        overflow-hidden
                      "
                    >

                      <img
                        src={productImage}
                        alt={productName}
                        className="
                          h-[330px]
                          sm:h-[350px]
                          lg:h-[380px]
                          w-full
                          object-cover
                          group-hover:scale-105
                          transition
                          duration-500
                        "
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://via.placeholder.com/600x700?text=No+Image";
                        }}
                      />

                      <span
                        className="
                          absolute
                          top-3
                          left-3
                          md:top-4
                          md:left-4
                          bg-black
                          text-white
                          px-3
                          py-1
                          rounded-full
                          text-xs
                          font-bold
                        "
                      >
                        WOMEN
                      </span>

                    </Link>

                    {/* DETAILS */}

                    <div className="p-4 md:p-5">

                      {/* BRAND */}

                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-widest
                          text-yellow-600
                          font-bold
                        "
                      >
                        {productBrand}
                      </p>

                      {/* NAME */}

                      <Link
                        to={`/product/${productId}`}
                      >
                        <h2
                          className="
                            text-lg
                            md:text-xl
                            font-bold
                            mt-2
                            line-clamp-1
                            hover:text-yellow-500
                            transition
                          "
                        >
                          {productName}
                        </h2>
                      </Link>

                      {/* PRODUCT TYPE */}

                      {productType && (
                        <span
                          className="
                            inline-block
                            bg-purple-100
                            text-purple-700
                            px-3
                            py-1
                            rounded-full
                            text-xs
                            font-semibold
                            mt-2
                          "
                        >
                          {productType}
                        </span>
                      )}

                      {/* CATEGORY */}

                      <p
                        className="
                          text-sm
                          text-gray-500
                          mt-2
                        "
                      >
                        Category:{" "}
                        {productItem?.category ||
                          "Women"}
                      </p>

                      {/* DESCRIPTION */}

                      {productItem?.desc && (
                        <p
                          className="
                            text-sm
                            text-gray-500
                            mt-2
                            line-clamp-2
                          "
                        >
                          {productItem.desc}
                        </p>
                      )}

                      {/* RATING */}

                      <div
                        className="
                          flex
                          items-center
                          gap-2
                          mt-3
                        "
                      >
                        <span className="text-yellow-400 text-sm">
                          ★★★★★
                        </span>

                        <span className="text-xs text-gray-500">
                          4.5
                        </span>
                      </div>

                      {/* PRICE */}

                      <p
                        className="
                          text-2xl
                          font-bold
                          mt-3
                        "
                      >
                        ₹{productItem?.price || 0}
                      </p>

                      {/* STOCK */}

                      <p
                        className={`
                          text-sm
                          mt-1
                          font-medium
                          ${
                            Number(
                              productItem?.stock || 0
                            ) > 0
                              ? "text-green-600"
                              : "text-red-500"
                          }
                        `}
                      >
                        {Number(
                          productItem?.stock || 0
                        ) > 0
                          ? `Stock: ${productItem.stock}`
                          : "Out of Stock"}
                      </p>

                      {/* SIZES */}

                      {Array.isArray(
                        productItem?.sizes
                      ) &&
                        productItem.sizes.length >
                          0 && (
                          <div
                            className="
                              flex
                              gap-2
                              mt-4
                              flex-wrap
                            "
                          >
                            {productItem.sizes.map(
                              (size, index) => (
                                <span
                                  key={`${productId}-${size}-${index}`}
                                  className="
                                    border
                                    border-gray-300
                                    px-2.5
                                    py-1
                                    rounded-md
                                    text-xs
                                    font-semibold
                                  "
                                >
                                  {size}
                                </span>
                              )
                            )}
                          </div>
                        )}

                      {/* BUTTONS */}

                      <div
                        className="
                          flex
                          flex-col
                          sm:flex-row
                          gap-2
                          mt-5
                        "
                      >

                        {productAlreadyInCart ? (

                          <Link
                            to="/cart"
                            className="
                              flex-1
                              bg-green-600
                              hover:bg-green-700
                              text-white
                              text-center
                              py-3
                              rounded-xl
                              font-semibold
                              transition
                            "
                          >
                            Go to Cart
                          </Link>

                        ) : (

                          <button
                            onClick={() =>
                              handleAddToCart(
                                productItem
                              )
                            }
                            disabled={
                              Number(
                                productItem?.stock ||
                                  0
                              ) <= 0
                            }
                            className="
                              flex-1
                              bg-black
                              hover:bg-gray-800
                              text-white
                              py-3
                              rounded-xl
                              font-semibold
                              disabled:bg-gray-400
                              disabled:cursor-not-allowed
                              transition
                            "
                          >
                            {Number(
                              productItem?.stock || 0
                            ) <= 0
                              ? "Out of Stock"
                              : "Add to Cart"}
                          </button>

                        )}

                        <Link
                          to={`/product/${productId}`}
                          className="
                            flex-1
                            px-5
                            py-3
                            bg-yellow-400
                            text-black
                            text-center
                            rounded-xl
                            font-semibold
                            hover:bg-yellow-300
                            transition
                          "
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

          /* =================================================
             NO PRODUCTS
          ================================================= */

          <div
            className="
              bg-white
              rounded-2xl
              shadow-md
              text-center
              py-16
              md:py-20
              px-5
            "
          >

            <div className="text-5xl mb-5">
              🛍️
            </div>

            <h2
              className="
                text-2xl
                md:text-3xl
                font-bold
              "
            >
              No Products Found
            </h2>

            <p className="text-gray-500 mt-2">
              Try another product type or brand.
            </p>

            <button
              onClick={clearFilters}
              className="
                mt-6
                bg-black
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-gray-800
              "
            >
              View All Women's Products
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Women;