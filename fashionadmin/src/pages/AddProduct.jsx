import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  // =====================================================
  // SIZE OPTIONS
  // =====================================================

  const NORMAL_SIZES = ["S", "M", "L", "XL", "XXL"];

  const PANT_SIZES = ["28", "30", "32", "34", "36", "38"];

  const KIDS_SIZES = [
    "1-2 Years",
    "4-5 Years",
    "6-8 Years",
    "10-12 Years",
  ];

  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    pName: "",
    desc: "",
    category: "",
    productType: "",
    type: "",
    brand: "",
    price: "",
    stock: "",
    sizes: [],
  });

  // =====================================================
  // IMAGES
  // =====================================================

  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  // =====================================================
  // STATES
  // =====================================================

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =====================================================
  // GET AVAILABLE SIZES
  // =====================================================

  const getAvailableSizes = () => {
    // Kids products
    if (formData.category === "Kids") {
      return KIDS_SIZES;
    }

    // Pants / Jeans
    if (
      formData.productType === "Pants" ||
      formData.productType === "Jeans"
    ) {
      return PANT_SIZES;
    }

    // Men / Women normal products
    return NORMAL_SIZES;
  };

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    // -------------------------------------------------
    // CATEGORY CHANGE
    // -------------------------------------------------

    if (name === "category") {
      setFormData((prev) => ({
        ...prev,
        category: value,
        type: value === "Kids" ? prev.type : "",
        sizes: [],
      }));

      return;
    }

    // -------------------------------------------------
    // PRODUCT TYPE CHANGE
    // -------------------------------------------------

    if (name === "productType") {
      setFormData((prev) => ({
        ...prev,
        productType: value,
        sizes: [],
      }));

      return;
    }

    // -------------------------------------------------
    // OTHER INPUTS
    // -------------------------------------------------

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // SIZE CHANGE
  // =====================================================

  const handleSizeChange = (size) => {
    setFormData((prev) => {
      const alreadySelected = prev.sizes.includes(size);

      return {
        ...prev,

        sizes: alreadySelected
          ? prev.sizes.filter((item) => item !== size)
          : [...prev.sizes, size],
      };
    });
  };

  // =====================================================
  // IMAGE CHANGE
  // =====================================================

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length === 0) {
      return;
    }

    setImages(files);

    const previews = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);
  };

  // =====================================================
  // REMOVE IMAGE
  // =====================================================

  const removeImage = (index) => {
    const newImages = images.filter(
      (_, imageIndex) => imageIndex !== index
    );

    const newPreviews = previewImages.filter(
      (_, imageIndex) => imageIndex !== index
    );

    setImages(newImages);
    setPreviewImages(newPreviews);
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    setFormData({
      pName: "",
      desc: "",
      category: "",
      productType: "",
      type: "",
      brand: "",
      price: "",
      stock: "",
      sizes: [],
    });

    setImages([]);
    setPreviewImages([]);
  };

  // =====================================================
  // ADD PRODUCT
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // =================================================
    // VALIDATION
    // =================================================

    if (!formData.pName.trim()) {
      setError("Please enter product name");
      return;
    }

    if (!formData.desc.trim()) {
      setError("Please enter product description");
      return;
    }

    if (!formData.category) {
      setError("Please select category");
      return;
    }

    if (!formData.productType) {
      setError("Please select product type");
      return;
    }

    // -------------------------------------------------
    // KIDS BOYS / GIRLS
    // -------------------------------------------------

    if (
      formData.category === "Kids" &&
      !formData.type
    ) {
      setError("Please select Boys or Girls");
      return;
    }

    // -------------------------------------------------
    // BRAND
    // -------------------------------------------------

    if (!formData.brand.trim()) {
      setError("Please enter brand");
      return;
    }

    // -------------------------------------------------
    // PRICE
    // -------------------------------------------------

    if (
      formData.price === "" ||
      Number(formData.price) <= 0
    ) {
      setError("Please enter valid price");
      return;
    }

    // -------------------------------------------------
    // STOCK
    // -------------------------------------------------

    if (
      formData.stock === "" ||
      Number(formData.stock) < 0
    ) {
      setError("Please enter valid stock");
      return;
    }

    // -------------------------------------------------
    // SIZE
    // -------------------------------------------------

    if (formData.sizes.length === 0) {
      setError("Please select at least one size");
      return;
    }

    // -------------------------------------------------
    // IMAGE
    // -------------------------------------------------

    if (images.length === 0) {
      setError("Please select at least one product image");
      return;
    }

    // =================================================
    // API
    // =================================================

    try {
      setLoading(true);

      const data = new FormData();

      // =================================================
      // BASIC DATA
      // =================================================

      data.append(
        "pName",
        formData.pName.trim()
      );

      data.append(
        "desc",
        formData.desc.trim()
      );

      data.append(
        "category",
        formData.category
      );

      data.append(
        "productType",
        formData.productType
      );

      data.append(
        "type",
        formData.type || ""
      );

      data.append(
        "brand",
        formData.brand.trim()
      );

      data.append(
        "price",
        formData.price
      );

      data.append(
        "stock",
        formData.stock
      );

      // =================================================
      // SIZES
      // =================================================

      formData.sizes.forEach((size) => {
        data.append("sizes", size);
      });

      // =================================================
      // IMAGES
      // =================================================

      images.forEach((image) => {
        data.append("images", image);
      });

      // =================================================
      // API REQUEST
      // =================================================

      const response = await axios.post(
        "http://localhost:5000/api/product/createproduct",
        data
      );

      console.log(
        "PRODUCT CREATED:",
        response.data
      );

      setMessage(
        response.data?.message ||
          "Product added successfully!"
      );

      // =================================================
      // RESET
      // =================================================

      resetForm();

      // =================================================
      // NAVIGATE
      // =================================================

      setTimeout(() => {
        navigate("/admin/products");
      }, 1200);

    } catch (err) {
      console.error(
        "ADD PRODUCT ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to add product"
      );

    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // JSX
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="max-w-6xl mx-auto mb-6">

        <div
          className="
            flex flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-4
          "
        >

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Add Product
            </h1>

            <p className="text-gray-500 mt-1">
              Add a new product to your store
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/admin/products")
            }
            className="
              bg-gray-800
              text-white
              px-5 py-2.5
              rounded-lg
              hover:bg-gray-900
            "
          >
            View Products
          </button>

        </div>

      </div>

      {/* =================================================
          FORM CARD
      ================================================= */}

      <div
        className="
          max-w-6xl
          mx-auto
          bg-white
          rounded-2xl
          shadow-md
          p-6
          md:p-8
        "
      >

        {/* =================================================
            SUCCESS
        ================================================= */}

        {message && (
          <div
            className="
              mb-6
              bg-green-100
              border border-green-300
              text-green-700
              px-4 py-3
              rounded-lg
            "
          >
            {message}
          </div>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="
              mb-6
              bg-red-100
              border border-red-300
              text-red-700
              px-4 py-3
              rounded-lg
            "
          >
            {error}
          </div>
        )}

        {/* =================================================
            FORM
        ================================================= */}

        <form onSubmit={handleSubmit}>

          {/* =================================================
              PRODUCT INFORMATION
          ================================================= */}

          <div className="mb-8">

            <h2
              className="
                text-xl
                font-semibold
                text-gray-800
                mb-5
              "
            >
              Product Information
            </h2>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-5
              "
            >

              {/* =================================================
                  PRODUCT NAME
              ================================================= */}

              <div className="md:col-span-2">

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Product Name
                </label>

                <input
                  type="text"
                  name="pName"
                  value={formData.pName}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <div className="md:col-span-2">

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Description
                </label>

                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Enter product description"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    resize-none
                  "
                />

              </div>

              {/* =================================================
                  CATEGORY
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    bg-white
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                >

                  <option value="">
                    Select Category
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

              {/* =================================================
                  PRODUCT TYPE
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Product Type
                </label>

                <select
                  name="productType"
                  value={formData.productType}
                  onChange={handleChange}
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    bg-white
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                >

                  <option value="">
                    Select Product Type
                  </option>

                  <option value="Shirt">
                    Shirt
                  </option>

                  <option value="T-Shirt">
                    T-Shirt
                  </option>

                  <option value="Hoodies">
                    Hoodies
                  </option>

                  <option value="Jeans">
                    Jeans
                  </option>

                  <option value="Pants">
                    Pants
                  </option>

                  <option value="Jackets">
                    Jackets
                  </option>

                  <option value="Formal">
                    Formal
                  </option>

                  <option value="Casual">
                    Casual
                  </option>

                  <option value="Traditional">
                    Traditional
                  </option>

                  <option value="Sweatshirts">
                    Sweatshirts
                  </option>

                  <option value="Shorts">
                    Shorts
                  </option>

                  <option value="Dresses">
                    Dresses
                  </option>

                  <option value="Tops">
                    Tops
                  </option>

                  <option value="Party Wear">
                    Party Wear
                  </option>

                </select>

              </div>

              {/* =================================================
                  KIDS COLLECTION
              ================================================= */}

              {formData.category === "Kids" && (

                <div>

                  <label
                    className="
                      block
                      text-sm
                      font-medium
                      text-gray-700
                      mb-2
                    "
                  >
                    Kids Collection
                  </label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-lg
                      px-4 py-3
                      bg-white
                      focus:outline-none
                      focus:ring-2
                      focus:ring-blue-500
                    "
                  >

                    <option value="">
                      Select Collection
                    </option>

                    <option value="Boys">
                      Boys
                    </option>

                    <option value="Girls">
                      Girls
                    </option>

                  </select>

                </div>

              )}

              {/* =================================================
                  BRAND
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Brand
                </label>

                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Enter brand name"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

              {/* =================================================
                  PRICE
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

              {/* =================================================
                  STOCK
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    text-sm
                    font-medium
                    text-gray-700
                    mb-2
                  "
                >
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="Enter stock quantity"
                  min="0"
                  className="
                    w-full
                    border
                    border-gray-300
                    rounded-lg
                    px-4 py-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

            </div>

          </div>

          {/* =================================================
              SIZES
          ================================================= */}

          <div className="mb-8">

            <h2
              className="
                text-xl
                font-semibold
                text-gray-800
                mb-2
              "
            >
              Available Sizes
            </h2>

            {/* =================================================
                SIZE INFORMATION
            ================================================= */}

            <p className="text-sm text-gray-500 mb-5">

              {formData.category === "Kids"
                ? "Select Kids Age Size"
                : formData.productType === "Pants" ||
                  formData.productType === "Jeans"
                ? "Select Waist Size"
                : "Select Clothing Size"}

            </p>

            {/* =================================================
                SIZE BUTTONS
            ================================================= */}

            <div className="flex flex-wrap gap-3">

              {getAvailableSizes().map((size) => (

                <button
                  type="button"
                  key={size}
                  onClick={() =>
                    handleSizeChange(size)
                  }
                  className={`
                    px-5 py-3
                    rounded-lg
                    border
                    font-semibold
                    transition
                    ${
                      formData.sizes.includes(size)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-500"
                    }
                  `}
                >
                  {size}
                </button>

              ))}

            </div>

            {/* =================================================
                SELECTED SIZES
            ================================================= */}

            {formData.sizes.length > 0 && (

              <p
                className="
                  text-sm
                  text-gray-500
                  mt-4
                "
              >
                Selected:{" "}
                <span className="font-semibold text-gray-700">
                  {formData.sizes.join(", ")}
                </span>
              </p>

            )}

          </div>

          {/* =================================================
              IMAGES
          ================================================= */}

          <div className="mb-8">

            <h2
              className="
                text-xl
                font-semibold
                text-gray-800
                mb-5
              "
            >
              Product Images
            </h2>

            <div
              className="
                border-2
                border-dashed
                border-gray-300
                rounded-xl
                p-6
                text-center
              "
            >

              <input
                type="file"
                id="productImages"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="hidden"
              />

              <label
                htmlFor="productImages"
                className="
                  cursor-pointer
                  inline-block
                  bg-blue-600
                  text-white
                  px-6 py-3
                  rounded-lg
                  hover:bg-blue-700
                "
              >
                Choose Images
              </label>

              <p
                className="
                  text-sm
                  text-gray-500
                  mt-3
                "
              >
                You can select multiple product images
              </p>

            </div>

            {/* =================================================
                IMAGE PREVIEW
            ================================================= */}

            {previewImages.length > 0 && (

              <div className="mt-6">

                <h3
                  className="
                    font-semibold
                    text-gray-700
                    mb-4
                  "
                >
                  Image Preview
                </h3>

                <div
                  className="
                    grid
                    grid-cols-2
                    sm:grid-cols-3
                    md:grid-cols-5
                    gap-4
                  "
                >

                  {previewImages.map(
                    (image, index) => (

                      <div
                        key={index}
                        className="relative group"
                      >

                        <img
                          src={image}
                          alt={`Product ${index + 1}`}
                          className="
                            w-full
                            h-32
                            object-cover
                            rounded-lg
                            border
                          "
                        />

                        <button
                          type="button"
                          onClick={() =>
                            removeImage(index)
                          }
                          className="
                            absolute
                            top-2 right-2
                            bg-red-500
                            text-white
                            w-7 h-7
                            rounded-full
                            opacity-90
                            hover:bg-red-600
                          "
                        >
                          ×
                        </button>

                      </div>

                    )
                  )}

                </div>

              </div>

            )}

          </div>

          {/* =================================================
              SUBMIT BUTTONS
          ================================================= */}

          <div
            className="
              border-t
              pt-6
              flex flex-col
              sm:flex-row
              gap-4
              justify-end
            "
          >

            <button
              type="button"
              onClick={() =>
                navigate("/admin/products")
              }
              className="
                px-6 py-3
                border
                border-gray-300
                rounded-lg
                text-gray-700
                hover:bg-gray-100
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                px-8 py-3
                bg-blue-600
                text-white
                rounded-lg
                font-semibold
                hover:bg-blue-700
                disabled:bg-gray-400
              "
            >
              {loading
                ? "Adding Product..."
                : "Add Product"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;