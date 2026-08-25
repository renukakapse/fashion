import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function Cart() {
  const {
    cartItems = [],
    removeFromCart,
    updateQuantity,
    loading,
  } = useCart();

  const navigate = useNavigate();

  // ==========================================
  // GET PRODUCT
  // ==========================================

  const getProduct = (item) => {
    return item?.productId || {};
  };

  // ==========================================
  // SUBTOTAL
  // ==========================================

  const subtotal = cartItems.reduce((total, item) => {
    const product = getProduct(item);

    const price = Number(product?.price) || 0;
    const quantity = Number(item?.quantity) || 1;

    return total + price * quantity;
  }, 0);

  // ==========================================
  // DELIVERY
  // ==========================================

  const deliveryCharge =
    subtotal === 0
      ? 0
      : subtotal >= 999
      ? 0
      : 99;

  // ==========================================
  // TOTAL
  // ==========================================

  const totalAmount = subtotal + deliveryCharge;

  // ==========================================
  // LOADING
  // ==========================================

  if (loading && cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin text-5xl mb-4">
            ⏳
          </div>

          <p className="text-gray-500">
            Loading cart...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (!cartItems.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full">
          <div className="text-6xl sm:text-7xl mb-5">
            🛒
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Looks like you haven't added anything yet.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-black text-white px-7 sm:px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 md:px-8 lg:px-10 py-8 sm:py-10 lg:py-12">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="mb-7 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Shopping Cart
        </h1>

        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          {cartItems.length} product
          {cartItems.length > 1 ? "s" : ""} in your cart
        </p>
      </div>

      {/* ==========================================
          MAIN GRID
      ========================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        {/* ==========================================
            CART ITEMS
        ========================================== */}

        <div className="lg:col-span-2 space-y-4 sm:space-y-5">

          {cartItems.map((item, index) => {
            const product = getProduct(item);

            const productId = product?._id;

            const productName =
              product?.pName || "Product";

            const itemPrice =
              Number(product?.price) || 0;

            const itemQuantity =
              Number(item?.quantity) || 1;

            const itemTotal =
              itemPrice * itemQuantity;

            const image =
              product?.images?.[0]?.url ||
              "https://via.placeholder.com/300x400?text=No+Image";

            return (
              <div
                key={`${productId}-${item.selectedSize}-${index}`}
                className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-4 md:p-5 shadow-sm"
              >

                {/* ==================================
                    PRODUCT
                ================================== */}

                <div className="flex gap-3 sm:gap-5">

                  {/* IMAGE */}

                  <Link
                    to={`/product/${productId}`}
                    className="flex-shrink-0"
                  >
                    <img
                      src={image}
                      alt={productName}
                      className="
                        w-24 h-32
                        sm:w-32 sm:h-40
                        md:w-36 md:h-44
                        object-cover
                        rounded-xl
                        border
                      "
                    />
                  </Link>

                  {/* INFO */}

                  <div className="flex-1 min-w-0">

                    {/* TOP */}

                    <div className="flex justify-between gap-2">

                      <div className="min-w-0">

                        {/* BRAND */}

                        <p className="text-[10px] sm:text-xs uppercase tracking-wider text-yellow-600 font-bold truncate">
                          {product?.brand || "Fashion"}
                        </p>

                        {/* PRODUCT NAME */}

                        <Link
                          to={`/product/${productId}`}
                        >
                          <h2
                            className="
                              text-base
                              sm:text-lg
                              md:text-xl
                              font-bold
                              mt-1
                              hover:text-yellow-500
                              line-clamp-2
                            "
                          >
                            {productName}
                          </h2>
                        </Link>

                        {/* CATEGORY */}

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                          {product?.category || ""}
                        </p>

                      </div>

                      {/* REMOVE */}

                      <button
                        onClick={() =>
                          removeFromCart(
                            productId,
                            item.selectedSize
                          )
                        }
                        className="
                          text-red-500
                          hover:text-red-700
                          text-xs
                          sm:text-sm
                          font-semibold
                          whitespace-nowrap
                        "
                      >
                        Remove
                      </button>

                    </div>

                    {/* SIZE */}

                    {item?.selectedSize && (
                      <div className="mt-2 sm:mt-4">

                        <span className="text-xs sm:text-sm text-gray-500">
                          Size:
                        </span>

                        <span
                          className="
                            ml-1 sm:ml-2
                            inline-flex
                            items-center
                            justify-center
                            w-8 h-7
                            sm:w-10 sm:h-8
                            border
                            rounded-lg
                            font-bold
                            text-xs sm:text-sm
                          "
                        >
                          {item.selectedSize}
                        </span>

                      </div>
                    )}

                    {/* PRICE + QUANTITY */}

                    <div
                      className="
                        mt-3 sm:mt-5
                        flex
                        flex-col
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                        gap-3
                      "
                    >

                      {/* PRICE */}

                      <p className="text-lg sm:text-xl font-bold">
                        ₹{itemPrice}
                      </p>

                      {/* QUANTITY */}

                      <div
                        className="
                          flex
                          items-center
                          border
                          border-gray-300
                          rounded-lg
                          overflow-hidden
                          w-fit
                        "
                      >

                        <button
                          onClick={() =>
                            updateQuantity(
                              productId,
                              "decrease",
                              item.selectedSize
                            )
                          }
                          disabled={itemQuantity <= 1}
                          className="
                            w-8 h-9
                            sm:w-10 sm:h-10
                            flex
                            items-center
                            justify-center
                            text-lg sm:text-xl
                            hover:bg-gray-100
                            disabled:opacity-30
                          "
                        >
                          −
                        </button>

                        <span
                          className="
                            w-9
                            sm:w-12
                            text-center
                            font-bold
                            text-sm sm:text-base
                          "
                        >
                          {itemQuantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              productId,
                              "increase",
                              item.selectedSize
                            )
                          }
                          className="
                            w-8 h-9
                            sm:w-10 sm:h-10
                            flex
                            items-center
                            justify-center
                            text-lg sm:text-xl
                            hover:bg-gray-100
                          "
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* ITEM TOTAL */}

                    <div className="text-left sm:text-right mt-2 sm:mt-3">

                      <span className="text-gray-500 text-xs sm:text-sm">
                        Total:{" "}
                      </span>

                      <span className="font-bold text-sm sm:text-base">
                        ₹{itemTotal}
                      </span>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* ==========================================
            SUMMARY
        ========================================== */}

        <div>

          <div
            className="
              bg-gray-50
              border
              rounded-2xl
              p-4
              sm:p-6
              lg:sticky
              lg:top-24
            "
          >

            <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
              Order Summary
            </h2>

            {/* SUBTOTAL */}

            <div className="flex justify-between mb-4 text-sm sm:text-base">

              <span className="text-gray-500">
                Subtotal
              </span>

              <span className="font-semibold">
                ₹{subtotal}
              </span>

            </div>

            {/* DELIVERY */}

            <div className="flex justify-between mb-4 text-sm sm:text-base">

              <span className="text-gray-500">
                Delivery
              </span>

              <span
                className={
                  deliveryCharge === 0
                    ? "text-green-600 font-semibold"
                    : "font-semibold"
                }
              >
                {deliveryCharge === 0
                  ? "FREE"
                  : `₹${deliveryCharge}`}
              </span>

            </div>

            {/* FREE DELIVERY MESSAGE */}

            {subtotal > 0 && subtotal < 999 && (
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                Add ₹{999 - subtotal} more for FREE
                delivery.
              </p>
            )}

            {/* TOTAL */}

            <div
              className="
                border-t
                pt-4
                flex
                justify-between
                text-lg
                sm:text-xl
              "
            >

              <span className="font-bold">
                Total
              </span>

              <span className="font-bold">
                ₹{totalAmount}
              </span>

            </div>

            {/* CHECKOUT */}

            <button
              onClick={() => navigate("/checkout")}
              className="
                w-full
                mt-6 sm:mt-7
                bg-black
                text-white
                py-3 sm:py-4
                rounded-xl
                font-bold
                text-sm sm:text-base
                hover:bg-gray-800
                transition
              "
            >
              Proceed to Checkout →
            </button>

            {/* CONTINUE */}

            <Link
              to="/shop"
              className="
                block
                text-center
                mt-4
                text-gray-500
                hover:text-black
                text-sm sm:text-base
              "
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Cart;