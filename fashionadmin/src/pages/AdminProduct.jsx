import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminProduct() {
  const API = "http://localhost:5000/api/product";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);

  // =====================================================
  // GET ALL PRODUCTS
  // =====================================================

  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API}/getallproduct`
      );

      console.log("PRODUCT API:", response.data);

      if (
        response.data &&
        response.data.success &&
        Array.isArray(response.data.products)
      ) {
        setProducts(response.data.products);
      } else {
        setProducts([]);
        setError("Products data not found.");
      }
    } catch (err) {
      console.error(
        "GET PRODUCTS ERROR:",
        err.response?.data || err.message
      );

      setProducts([]);

      setError(
        err.response?.data?.message ||
          "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  useEffect(() => {
    getProducts();
  }, []);

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const deleteProduct = async (id) => {
    if (!id) {
      alert("Product ID not found");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `${API}/deleteproduct/${id}`
      );

      alert("Product deleted successfully");

      // Remove immediately from screen
      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) =>
            String(product._id) !== String(id)
        )
      );

    } catch (err) {
      console.error(
        "DELETE ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  // =====================================================
  // OPEN UPDATE
  // =====================================================

  const openEdit = (product) => {
    setEditingProduct({
      _id: product._id || "",

      pName: product.pName || "",

      desc: product.desc || "",

      category: product.category || "",

      productType: product.productType || "",

      type: product.type || "",

      brand: product.brand || "",

      price:
        product.price !== undefined
          ? product.price
          : "",

      stock:
        product.stock !== undefined
          ? product.stock
          : "",

      sizes: Array.isArray(product.sizes)
        ? product.sizes
        : [],
    });
  };

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditingProduct((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // SIZE CHANGE
  // =====================================================

  const handleEditSize = (size) => {
    setEditingProduct((previous) => {
      const alreadySelected =
        previous.sizes.includes(size);

      return {
        ...previous,

        sizes: alreadySelected
          ? previous.sizes.filter(
              (item) => item !== size
            )
          : [...previous.sizes, size],
      };
    });
  };

  // =====================================================
  // UPDATE PRODUCT
  // =====================================================

  const updateProduct = async (e) => {
    e.preventDefault();

    if (!editingProduct?._id) {
      alert("Product ID not found");
      return;
    }

    try {
      setUpdateLoading(true);

      const data = {
        pName: editingProduct.pName.trim(),

        desc: editingProduct.desc.trim(),

        category: editingProduct.category,

        productType:
          editingProduct.productType,

        type:
          editingProduct.category === "Kids"
            ? editingProduct.type
            : "",

        brand: editingProduct.brand.trim(),

        price: Number(editingProduct.price),

        stock: Number(editingProduct.stock),

        sizes: editingProduct.sizes,
      };

      console.log("UPDATE DATA:", data);

      const response = await axios.put(
        `${API}/updateproduct/${editingProduct._id}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log(
        "UPDATE RESPONSE:",
        response.data
      );

      alert(
        response.data?.message ||
          "Product updated successfully"
      );

      setEditingProduct(null);

      await getProducts();

    } catch (err) {
      console.error(
        "UPDATE ERROR:",
        err.response?.data || err.message
      );

      alert(
        err.response?.data?.message ||
          "Product update failed"
      );
    } finally {
      setUpdateLoading(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="text-center">

          <div className="text-5xl mb-4">
            🛍️
          </div>

          <h2 className="text-xl font-bold">
            Loading Products...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      <div className="max-w-7xl mx-auto">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Products
            </h1>

            <p className="text-gray-500 mt-1">
              Total Products:{" "}
              <span className="font-bold text-black">
                {products.length}
              </span>
            </p>

          </div>

          <div className="flex gap-3">

            <button
              onClick={getProducts}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold"
            >
              🔄 Refresh
            </button>

          </div>

        </div>

        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">

            <p className="font-semibold">
              {error}
            </p>

            <p className="text-sm mt-1">
              API: {API}/getallproduct
            </p>

          </div>
        )}

        {/* ================================================= */}
        {/* NO PRODUCTS */}
        {/* ================================================= */}

        {products.length === 0 ? (

          <div className="bg-white rounded-2xl shadow p-10 text-center">

            <div className="text-6xl mb-4">
              🛍️
            </div>

            <h2 className="text-2xl font-bold text-gray-700">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-2">
              There are no products in database.
            </p>

            <button
              onClick={getProducts}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Reload Products
            </button>

          </div>

        ) : (

          /* ================================================= */
          /* PRODUCT TABLE */
          /* ================================================= */

          <div className="bg-white border rounded-2xl overflow-hidden shadow">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-900 text-white">

                  <tr>

                    <th className="p-4 text-left">
                      Product
                    </th>

                    <th className="p-4 text-left">
                      Category
                    </th>

                    <th className="p-4 text-left">
                      Product Type
                    </th>

                    <th className="p-4 text-left">
                      Brand
                    </th>

                    <th className="p-4 text-left">
                      Price
                    </th>

                    <th className="p-4 text-left">
                      Stock
                    </th>

                    <th className="p-4 text-left">
                      Sizes
                    </th>

                    <th className="p-4 text-left">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {products.map((product) => {

                    const productId =
                      product._id;

                    const image =
                      Array.isArray(
                        product.images
                      ) &&
                      product.images.length > 0 &&
                      product.images[0]?.url
                        ? product.images[0].url
                        : "https://via.placeholder.com/100x100?text=No+Image";

                    return (
                      <tr
                        key={productId}
                        className="border-t hover:bg-gray-50"
                      >

                        {/* PRODUCT */}

                        <td className="p-4">

                          <div className="flex items-center gap-4 min-w-[250px]">

                            <img
                              src={image}
                              alt={
                                product.pName ||
                                "Product"
                              }
                              className="w-16 h-16 object-cover rounded-xl border"
                              onError={(e) => {
                                e.currentTarget.src =
                                  "https://via.placeholder.com/100x100?text=No+Image";
                              }}
                            />

                            <div>

                              <p className="font-bold text-gray-800">
                                {product.pName ||
                                  "Unnamed Product"}
                              </p>

                              <p className="text-xs text-gray-400 mt-1">
                                ID: {productId}
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* CATEGORY */}

                        <td className="p-4">

                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {product.category ||
                              "-"}
                          </span>

                          {product.type && (
                            <p className="text-xs text-gray-500 mt-2">
                              Type:{" "}
                              {product.type}
                            </p>
                          )}

                        </td>

                        {/* PRODUCT TYPE */}

                        <td className="p-4">

                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {product.productType ||
                              "-"}
                          </span>

                        </td>

                        {/* BRAND */}

                        <td className="p-4 font-semibold">
                          {product.brand || "-"}
                        </td>

                        {/* PRICE */}

                        <td className="p-4">

                          <span className="font-bold text-lg">
                            ₹{product.price ?? 0}
                          </span>

                        </td>

                        {/* STOCK */}

                        <td className="p-4">

                          <span
                            className={
                              Number(
                                product.stock
                              ) < 10
                                ? "bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold"
                                : "bg-green-100 text-green-600 px-3 py-1 rounded-full font-bold"
                            }
                          >
                            {product.stock ?? 0}
                          </span>

                        </td>

                        {/* SIZES */}

                        <td className="p-4">

                          <div className="flex flex-wrap gap-1">

                            {Array.isArray(
                              product.sizes
                            ) &&
                            product.sizes.length >
                              0 ? (

                              product.sizes.map(
                                (size, index) => (
                                  <span
                                    key={`${productId}-${size}-${index}`}
                                    className="border px-2 py-1 rounded text-xs font-semibold"
                                  >
                                    {size}
                                  </span>
                                )
                              )

                            ) : (

                              <span className="text-gray-400 text-sm">
                                No sizes
                              </span>

                            )}

                          </div>

                        </td>

                        {/* ACTION */}

                        <td className="p-4">

                          <div className="flex gap-2">

                            <button
                              onClick={() =>
                                openEdit(product)
                              }
                              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                              Update
                            </button>

                            <button
                              onClick={() =>
                                deleteProduct(
                                  productId
                                )
                              }
                              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </div>

      {/* ===================================================== */}
      {/* UPDATE MODAL */}
      {/* ===================================================== */}

      {editingProduct && (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            {/* HEADER */}

            <div className="p-6 border-b flex justify-between items-center">

              <div>

                <h2 className="text-2xl font-bold">
                  Update Product
                </h2>

                <p className="text-gray-500 text-sm">
                  Edit product details
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setEditingProduct(null)
                }
                className="text-3xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={updateProduct}
              className="p-6 space-y-5"
            >

              {/* NAME */}

              <div>

                <label className="block font-semibold mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="pName"
                  value={
                    editingProduct.pName
                  }
                  onChange={
                    handleEditChange
                  }
                  className="w-full border rounded-lg px-4 py-3"
                  required
                />

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="block font-semibold mb-2">
                  Description
                </label>

                <textarea
                  name="desc"
                  value={
                    editingProduct.desc
                  }
                  onChange={
                    handleEditChange
                  }
                  rows="4"
                  className="w-full border rounded-lg px-4 py-3"
                  required
                />

              </div>

              {/* CATEGORY */}

              <div>

                <label className="block font-semibold mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={
                    editingProduct.category
                  }
                  onChange={
                    handleEditChange
                  }
                  className="w-full border rounded-lg px-4 py-3"
                  required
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

              {/* PRODUCT TYPE */}

              <div>

                <label className="block font-semibold mb-2">
                  Product Type
                </label>

                <select
                  name="productType"
                  value={
                    editingProduct.productType
                  }
                  onChange={
                    handleEditChange
                  }
                  className="w-full border rounded-lg px-4 py-3"
                  required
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

                  <option value="Formal">
                    Formal
                  </option>

                  <option value="Casual">
                    Casual
                  </option>

                  <option value="Traditional">
                    Traditional
                  </option>

                  <option value="Jackets">
                    Jackets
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

              {/* KIDS TYPE */}

              {editingProduct.category ===
                "Kids" && (

                <div>

                  <label className="block font-semibold mb-2">
                    Kids Type
                  </label>

                  <select
                    name="type"
                    value={
                      editingProduct.type
                    }
                    onChange={
                      handleEditChange
                    }
                    className="w-full border rounded-lg px-4 py-3"
                  >

                    <option value="">
                      Select Kids Type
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

              {/* BRAND */}

              <div>

                <label className="block font-semibold mb-2">
                  Brand
                </label>

                <input
                  type="text"
                  name="brand"
                  value={
                    editingProduct.brand
                  }
                  onChange={
                    handleEditChange
                  }
                  className="w-full border rounded-lg px-4 py-3"
                  required
                />

              </div>

              {/* PRICE + STOCK */}

              <div className="grid md:grid-cols-2 gap-4">

                <div>

                  <label className="block font-semibold mb-2">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={
                      editingProduct.price
                    }
                    onChange={
                      handleEditChange
                    }
                    className="w-full border rounded-lg px-4 py-3"
                    required
                  />

                </div>

                <div>

                  <label className="block font-semibold mb-2">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    min="0"
                    value={
                      editingProduct.stock
                    }
                    onChange={
                      handleEditChange
                    }
                    className="w-full border rounded-lg px-4 py-3"
                    required
                  />

                </div>

              </div>

              {/* SIZES */}

              <div>

                <label className="block font-semibold mb-3">
                  Available Sizes
                </label>

                <div className="flex flex-wrap gap-3">

                  {[
                    "S",
                    "M",
                    "L",
                    "XL",
                    "XXL",
                  ].map((size) => (

                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        handleEditSize(
                          size
                        )
                      }
                      className={`px-5 py-2 rounded-lg border font-semibold ${
                        editingProduct.sizes.includes(
                          size
                        )
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 border-gray-300"
                      }`}
                    >
                      {size}
                    </button>

                  ))}

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex justify-end gap-3 pt-4 border-t">

                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct(null)
                  }
                  className="px-6 py-3 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updateLoading}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {updateLoading
                    ? "Updating..."
                    : "Update Product"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminProduct;