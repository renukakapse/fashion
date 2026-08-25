import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

// =====================================================
// BACKEND API
// =====================================================

const API = "https://fashion-3-w0ee.onrender.com";

function Kids() {
  const [allProducts, setAllProducts] = useState([]);
  const [kidsBanner, setKidsBanner] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const { addToCart, cartItems = [] } = useCart();

  // =====================================================
  // FETCH PRODUCTS + KIDS BANNER
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${API}/api/product/getallproduct`
        );

        console.log("PRODUCT API:", response.data);

        let products = [];

        if (Array.isArray(response.data)) {
          products = response.data;
        } else if (Array.isArray(response.data?.products)) {
          products = response.data.products;
        } else if (Array.isArray(response.data?.data)) {
          products = response.data.data;
        }

        setAllProducts(products);
      } catch (error) {
        console.log(
          "Products fetch error:",
          error.response?.data || error.message
        );

        setAllProducts([]);
      }
    };

    const fetchKidsBanner = async () => {
      try {
        const response = await axios.get(
          `${API}/kidsCollection`
        );

        console.log("KIDS BANNER:", response.data);

        setKidsBanner(response.data);
      } catch (error) {
        console.log(
          "Kids banner error:",
          error.response?.data || error.message
        );

        setKidsBanner(null);
      }
    };

    fetchProducts();
    fetchKidsBanner();
  }, []);

  // =====================================================
  // CATEGORY OPTIONS
  // =====================================================

  const categoryOptions = [
    "All",
    "Shirt",
    "T-Shirt",
    "Hoodie",
    "Jeans",
    "Formal",
    "Casual",
    "Traditional",
  ];

  // =====================================================
  // TYPE OPTIONS
  // =====================================================

  const typeOptions = [
    "All",
    "Boys",
    "Girls",
  ];

  // =====================================================
  // CHECK TEXT
  // =====================================================

  const getProductText = (product) => {
    return `
      ${product.pName || ""}
      ${product.desc || ""}
      ${product.category || ""}
      ${product.productType || ""}
      ${product.type || ""}
      ${product.gender || ""}
    `
      .toLowerCase()
      .trim();
  };

  // =====================================================
  // KIDS PRODUCTS
  // =====================================================

  const kidsProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const category = String(
        product.category || ""
      )
        .toLowerCase()
        .trim();

      const productType = String(
        product.productType || ""
      )
        .toLowerCase()
        .trim();

      const type = String(
        product.type || ""
      )
        .toLowerCase()
        .trim();

      const gender = String(
        product.gender || ""
      )
        .toLowerCase()
        .trim();

      const pName = String(
        product.pName || ""
      ).toLowerCase();

      const desc = String(
        product.desc || ""
      ).toLowerCase();

      return (
        category === "kids" ||
        category === "kid" ||
        category === "boys" ||
        category === "girls" ||

        productType === "kids" ||
        productType === "kid" ||

        type === "boys" ||
        type === "girls" ||

        gender === "boys" ||
        gender === "girls" ||

        pName.includes("kids") ||
        pName.includes("kid") ||
        pName.includes("boy") ||
        pName.includes("girl") ||

        desc.includes("kids") ||
        desc.includes("kid") ||
        desc.includes("boy") ||
        desc.includes("girl")
      );
    });
  }, [allProducts]);

  // =====================================================
  // BRANDS
  // =====================================================

  const brands = useMemo(() => {
    const brandList = kidsProducts
      .map((product) => product.brand)
      .filter(Boolean);

    return [
      "All",
      ...new Set(brandList),
    ];
  }, [kidsProducts]);

  // =====================================================
  // CATEGORY MATCH
  // =====================================================

  const categoryMatches = (
    product,
    selectedCategory
  ) => {
    if (selectedCategory === "All") {
      return true;
    }

    const text = getProductText(product);
    const category =
      selectedCategory.toLowerCase();

    if (category === "t-shirt") {
      return (
        text.includes("t-shirt") ||
        text.includes("tshirt") ||
        text.includes("tee shirt")
      );
    }

    if (category === "shirt") {
      return (
        text.includes("shirt") &&
        !text.includes("t-shirt") &&
        !text.includes("tshirt")
      );
    }

    if (category === "hoodie") {
      return text.includes("hoodie");
    }

    if (category === "jeans") {
      return text.includes("jean");
    }

    if (category === "formal") {
      return text.includes("formal");
    }

    if (category === "casual") {
      return text.includes("casual");
    }

    if (category === "traditional") {
      return text.includes("traditional");
    }

    return false;
  };

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = useMemo(() => {
    let products = [...kidsProducts];

    // CATEGORY
    if (selectedCategory !== "All") {
      products = products.filter((product) =>
        categoryMatches(
          product,
          selectedCategory
        )
      );
    }

    // BOYS / GIRLS
    if (selectedType !== "All") {
      const selected =
        selectedType.toLowerCase();

      products = products.filter((product) => {
        const productType = String(
          product.type || ""
        ).toLowerCase();

        const gender = String(
          product.gender || ""
        ).toLowerCase();

        const text =
          getProductText(product);

        if (selected === "boys") {
          return (
            productType === "boys" ||
            gender === "boys" ||
            text.includes("boys") ||
            text.includes("boy")
          );
        }

        if (selected === "girls") {
          return (
            productType === "girls" ||
            gender === "girls" ||
            text.includes("girls") ||
            text.includes("girl")
          );
        }

        return true;
      });
    }

    // BRAND
    if (selectedBrand !== "All") {
      products = products.filter(
        (product) =>
          product.brand === selectedBrand
      );
    }

    // SORT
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
    kidsProducts,
    selectedCategory,
    selectedType,
    selectedBrand,
    sortOption,
  ]);

  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSelectedType("All");
    setSortOption("default");
  };

  // =====================================================
  // IMAGE
  // =====================================================

  const getProductImage = (product) => {
    if (
      Array.isArray(product.images) &&
      product.images.length > 0
    ) {
      const firstImage =
        product.images[0];

      if (
        typeof firstImage === "object" &&
        firstImage?.url
      ) {
        return firstImage.url;
      }

      if (
        typeof firstImage === "string"
      ) {
        return firstImage;
      }
    }

    return "https://via.placeholder.com/500x600?text=No+Image";
  };

  // =====================================================
  // CATEGORY CLICK
  // =====================================================

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);

    setTimeout(() => {
      window.scrollTo({
        top: 650,
        behavior: "smooth",
      });
    }, 100);
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[520px] sm:min-h-[580px] md:min-h-[620px] lg:min-h-[680px] overflow-hidden text-white">

        {/* IMAGE */}

        <div className="absolute inset-0">

          <img
            src={
              kidsBanner?.image ||
              "https://images.unsplash.com/photo-1503919545889-aef636e10ad4"
            }
            alt="Kids Collection"
            className="w-full h-full object-cover object-center"
          />

        </div>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"></div>

        {/* CONTENT */}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-24 sm:py-28 md:py-32 lg:py-36">

          <div className="max-w-2xl">

            <p className="uppercase tracking-[0.2em] sm:tracking-[0.3em] text-yellow-400 text-xs sm:text-sm font-semibold mb-4 sm:mb-5">
              {kidsBanner?.title ||
                "Kids Collection"}
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              {kidsBanner?.subtitle ||
                "Little Styles, Big Smiles"}
            </h1>

            <p className="mt-5 sm:mt-6 text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {kidsBanner?.description ||
                "Fun, comfortable and stylish fashion for your little ones."}
            </p>

            {/* HERO BUTTONS */}

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-9">

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedType("All");
                }}
                className="w-full sm:w-auto bg-yellow-400 text-black px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold hover:bg-yellow-300 transition text-sm sm:text-base"
              >
                Shop Kids Collection
              </button>

              <button
                onClick={() =>
                  setSelectedType("Boys")
                }
                className="w-full sm:w-auto border border-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold hover:bg-white hover:text-black transition text-sm sm:text-base"
              >
                👦 Boys Collection
              </button>

              <button
                onClick={() =>
                  setSelectedType("Girls")
                }
                className="w-full sm:w-auto border border-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold hover:bg-white hover:text-black transition text-sm sm:text-base"
              >
                👧 Girls Collection
              </button>

            </div>

          </div>

        </div>

        {/* CURVE */}

        <div className="absolute bottom-0 left-0 right-0 h-7 sm:h-10 bg-gray-50 rounded-t-[50%]"></div>

      </section>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10 sm:py-14 md:py-16">

        {/* TITLE */}

        <div className="text-center mb-8 sm:mb-10 md:mb-12">

          <p className="text-yellow-500 font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm">
            Cute & Comfortable
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3">
            Kids Fashion
          </h2>

          <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Discover stylish and comfortable clothes
            for boys and girls.
          </p>

        </div>

        {/* =====================================================
            FILTER
        ===================================================== */}

        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 mb-7 sm:mb-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* CATEGORY */}

            <div>

              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Category
              </label>

              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-xl outline-none bg-white focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              >
                {categoryOptions.map(
                  (category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  )
                )}
              </select>

            </div>

            {/* COLLECTION */}

            <div>

              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Collection
              </label>

              <select
                value={selectedType}
                onChange={(e) =>
                  setSelectedType(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-xl outline-none bg-white focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              >
                {typeOptions.map(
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

              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Brand
              </label>

              <select
                value={selectedBrand}
                onChange={(e) =>
                  setSelectedBrand(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-xl outline-none bg-white focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              >
                {brands.map(
                  (brand) => (
                    <option
                      key={brand}
                      value={brand}
                    >
                      {brand}
                    </option>
                  )
                )}
              </select>

            </div>

            {/* SORT */}

            <div>

              <label className="block text-sm font-semibold text-gray-600 mb-2">
                Sort By
              </label>

              <select
                value={sortOption}
                onChange={(e) =>
                  setSortOption(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-xl outline-none bg-white focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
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

          {(selectedCategory !== "All" ||
            selectedBrand !== "All" ||
            selectedType !== "All" ||
            sortOption !== "default") && (

            <button
              onClick={clearFilters}
              className="mt-5 text-sm font-semibold text-red-500 hover:text-red-700"
            >
              ✕ Clear All Filters
            </button>

          )}

        </div>

        {/* =====================================================
            CATEGORY BUTTONS
        ===================================================== */}

        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-4 mb-6 sm:mb-8 scrollbar-hide">

          {categoryOptions.map(
            (category) => (

              <button
                key={category}
                onClick={() =>
                  handleCategoryClick(
                    category
                  )
                }
                className={`flex-shrink-0 whitespace-nowrap px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border font-semibold text-sm sm:text-base transition ${
                  selectedCategory === category
                    ? "bg-black text-white border-black shadow-lg"
                    : "bg-white text-gray-700 border-gray-300 hover:border-black"
                }`}
              >
                {category}
              </button>

            )
          )}

        </div>

        {/* =====================================================
            BOYS / GIRLS
        ===================================================== */}

        <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-3 mb-8 sm:mb-10">

          <button
            onClick={() =>
              setSelectedType("All")
            }
            className={`px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold border text-xs sm:text-base ${
              selectedType === "All"
                ? "bg-yellow-400 border-yellow-400"
                : "bg-white border-gray-300"
            }`}
          >
            All Kids
          </button>

          <button
            onClick={() =>
              setSelectedType("Boys")
            }
            className={`px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold border text-xs sm:text-base ${
              selectedType === "Boys"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white border-gray-300"
            }`}
          >
            👦 Boys
          </button>

          <button
            onClick={() =>
              setSelectedType("Girls")
            }
            className={`px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold border text-xs sm:text-base ${
              selectedType === "Girls"
                ? "bg-pink-500 text-white border-pink-500"
                : "bg-white border-gray-300"
            }`}
          >
            👧 Girls
          </button>

        </div>

        {/* =====================================================
            RESULT
        ===================================================== */}

        <div className="mb-6 sm:mb-7">

          <h3 className="text-2xl sm:text-3xl font-bold">
            {selectedCategory === "All"
              ? "All Kids Products"
              : `Kids ${selectedCategory}`}
          </h3>

          <p className="text-gray-500 mt-1 text-sm sm:text-base">
            {filteredProducts.length} products found
          </p>

        </div>

        {/* =====================================================
            PRODUCTS
        ===================================================== */}

        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">

            {filteredProducts.map(
              (product) => {

                const id =
                  product._id || product.id;

                const productAlreadyInCart =
                  cartItems?.some(
                    (item) => {

                      const cartProductId =
                        item.productId?._id ||
                        item.productId ||
                        item._id ||
                        item.id;

                      return (
                        String(cartProductId) ===
                        String(id)
                      );
                    }
                  );

                return (

                  <div
                    key={id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition"
                  >

                    {/* IMAGE */}

                    <Link
                      to={`/product/${id}`}
                      className="block overflow-hidden"
                    >

                      <img
                        src={getProductImage(
                          product
                        )}
                        alt={
                          product.pName ||
                          "Kids Product"
                        }
                        className="w-full h-72 sm:h-80 md:h-80 lg:h-72 xl:h-80 object-cover group-hover:scale-105 transition duration-500"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://via.placeholder.com/500x600?text=No+Image";
                        }}
                      />

                    </Link>

                    {/* DETAILS */}

                    <div className="p-4 sm:p-5">

                      <p className="text-[10px] sm:text-xs uppercase tracking-widest text-yellow-600 font-bold">
                        {product.brand ||
                          "Premium Brand"}
                      </p>

                      <Link
                        to={`/product/${id}`}
                      >

                        <h2 className="text-base sm:text-lg font-bold mt-2 hover:text-yellow-500 line-clamp-1">
                          {product.pName ||
                            "Kids Product"}
                        </h2>

                      </Link>

                      <p className="text-xs sm:text-sm text-gray-500 mt-1 line-clamp-2 min-h-[32px] sm:min-h-[40px]">
                        {product.desc ||
                          "No description available"}
                      </p>

                      <p className="text-xl sm:text-2xl font-bold mt-3">
                        ₹{product.price || 0}
                      </p>

                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Stock: {product.stock ?? 0}
                      </p>

                      {/* BUTTONS */}

                      <div className="grid grid-cols-2 gap-2 mt-4 sm:mt-5">

                        {productAlreadyInCart ? (

                          <Link
                            to="/cart"
                            className="bg-green-600 text-white text-center py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm hover:bg-green-700"
                          >
                            Go to Cart
                          </Link>

                        ) : (

                          <button
                            onClick={() =>
                              addToCart(
                                product
                              )
                            }
                            className="bg-black text-white py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm hover:bg-gray-800"
                          >
                            Add to Cart
                          </button>

                        )}

                        <Link
                          to={`/product/${id}`}
                          className="bg-yellow-400 hover:bg-yellow-300 text-center py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm"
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

          <div className="bg-white rounded-2xl shadow-md text-center py-16 sm:py-20 px-5">

            <div className="text-5xl sm:text-6xl mb-5">
              🛍️
            </div>

            <h2 className="text-xl sm:text-2xl font-bold">
              No Kids Products Found
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Please add Kids products from Admin Panel.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800"
            >
              View All
            </button>

          </div>

        )}

      </div>
    </div>
  );
}

export default Kids;