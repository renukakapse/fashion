import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function CheckOut() {
  const navigate = useNavigate();

  const {
    cartItems = [],
    clearCart,
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // =====================================================
  // LIVE BACKEND API
  // =====================================================

  const API =
    "https://fashion-3-w0ee.onrender.com";

  // =====================================================
  // USER ID
  // =====================================================

  const getUserId = () => {
    const userId = localStorage.getItem("userId");

    if (userId) {
      return userId;
    }

    const currentUser =
      localStorage.getItem("currentUser");

    if (currentUser) {
      try {
        const user =
          JSON.parse(currentUser);

        return (
          user?._id ||
          user?.id ||
          user?.userId ||
          null
        );
      } catch (error) {
        console.error(
          "CURRENT USER PARSE ERROR:",
          error
        );

        return null;
      }
    }

    // Also check "user" because your
    // CartContext uses it
    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      try {
        const user =
          JSON.parse(storedUser);

        return (
          user?._id ||
          user?.id ||
          user?.userId ||
          null
        );
      } catch (error) {
        console.error(
          "USER PARSE ERROR:",
          error
        );

        return null;
      }
    }

    return null;
  };

  // =====================================================
  // GET PRODUCT
  // =====================================================

  const getProduct = (item) => {
    if (
      item?.productId &&
      typeof item.productId === "object"
    ) {
      return item.productId;
    }

    if (item?.product) {
      return item.product;
    }

    return item;
  };

  // =====================================================
  // TOTAL
  // =====================================================

  const subtotal = cartItems.reduce(
    (total, item) => {
      const product =
        getProduct(item);

      const price =
        Number(product?.price || 0);

      const quantity =
        Number(item?.quantity || 1);

      return (
        total +
        price * quantity
      );
    },
    0
  );

  const delivery =
    subtotal === 0
      ? 0
      : subtotal >= 999
      ? 0
      : 99;

  const total =
    subtotal + delivery;

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // LOAD RAZORPAY
  // =====================================================

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script =
        document.createElement(
          "script"
        );

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(
        script
      );
    });
  };

  // =====================================================
  // COD ORDER
  // =====================================================

  const placeCODOrder = async (
    userId
  ) => {
    try {
      const response =
        await axios.post(
          `${API}/api/order/checkout`,
          {
            userId,

            shippingAddress:
              formData,

            paymentMethod:
              "COD",
          }
        );

      console.log(
        "COD RESPONSE:",
        response.data
      );

      if (
        !response.data?.success
      ) {
        throw new Error(
          response.data?.message ||
            "Order failed"
        );
      }

      alert(
        "Order placed successfully!"
      );

      clearCart();

      navigate("/orders");
    } catch (error) {
      console.error(
        "COD ORDER ERROR:",
        error.response?.data ||
          error.message
      );

      throw error;
    }
  };

  // =====================================================
  // ONLINE PAYMENT
  // =====================================================

  const startOnlinePayment =
    async (userId) => {
      // -----------------------------------------------
      // LOAD RAZORPAY
      // -----------------------------------------------

      const loaded =
        await loadRazorpay();

      if (!loaded) {
        throw new Error(
          "Razorpay SDK failed to load"
        );
      }

      // -----------------------------------------------
      // CREATE RAZORPAY ORDER
      // -----------------------------------------------

      const response =
        await axios.post(
          `${API}/api/payment/create-order`,
          {
            userId,
            amount: total,
          }
        );

      console.log(
        "RAZORPAY ORDER RESPONSE:",
        response.data
      );

      if (
        !response.data?.success
      ) {
        throw new Error(
          response.data?.message ||
            "Unable to create payment"
        );
      }

      const razorpayOrder =
        response.data.order;

      if (!razorpayOrder?.id) {
        throw new Error(
          "Razorpay order ID is missing"
        );
      }

      // -----------------------------------------------
      // RAZORPAY OPTIONS
      // -----------------------------------------------

      const razorpayKey =
        import.meta.env
          .VITE_RAZORPAY_KEY_ID;

      if (!razorpayKey) {
        throw new Error(
          "Razorpay key is missing. Add VITE_RAZORPAY_KEY_ID in frontend environment variables."
        );
      }

      const options = {
        key: razorpayKey,

        amount:
          razorpayOrder.amount,

        currency:
          razorpayOrder.currency ||
          "INR",

        name:
          "Fashion E-Commerce",

        description:
          "Order Payment",

        order_id:
          razorpayOrder.id,

        prefill: {
          name:
            formData.name,

          contact:
            formData.phone,
        },

        theme: {
          color:
            "#000000",
        },

        // ---------------------------------------------
        // PAYMENT SUCCESS
        // ---------------------------------------------

        handler:
          async function (
            paymentResponse
          ) {
            try {
              console.log(
                "PAYMENT RESPONSE:",
                paymentResponse
              );

              const verify =
                await axios.post(
                  `${API}/api/payment/verify`,
                  {
                    userId,

                    razorpay_order_id:
                      paymentResponse.razorpay_order_id,

                    razorpay_payment_id:
                      paymentResponse.razorpay_payment_id,

                    razorpay_signature:
                      paymentResponse.razorpay_signature,

                    shippingAddress:
                      formData,

                    paymentMethod:
                      "ONLINE",
                  }
                );

              console.log(
                "VERIFY RESPONSE:",
                verify.data
              );

              if (
                !verify.data?.success
              ) {
                throw new Error(
                  verify.data?.message ||
                    "Payment verification failed"
                );
              }

              alert(
                "Payment successful! Order placed."
              );

              clearCart();

              navigate("/orders");
            } catch (error) {
              console.error(
                "VERIFY ERROR:",
                error.response?.data ||
                  error.message
              );

              alert(
                error.response?.data
                  ?.message ||
                  error.message ||
                  "Payment verification failed"
              );

              setLoading(false);
            }
          },

        // ---------------------------------------------
        // PAYMENT MODAL DISMISSED
        // ---------------------------------------------

        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      // -----------------------------------------------
      // OPEN RAZORPAY
      // -----------------------------------------------

      const razorpay =
        new window.Razorpay(
          options
        );

      // -----------------------------------------------
      // PAYMENT FAILED
      // -----------------------------------------------

      razorpay.on(
        "payment.failed",
        (response) => {
          console.error(
            "PAYMENT FAILED:",
            response
          );

          alert(
            response.error
              ?.description ||
              "Payment failed"
          );

          setLoading(false);
        }
      );

      razorpay.open();
    };

  // =====================================================
  // PLACE ORDER
  // =====================================================

  const handlePlaceOrder =
    async (e) => {
      e.preventDefault();

      if (loading) {
        return;
      }

      // -----------------------------------------------
      // GET USER ID
      // -----------------------------------------------

      const userId =
        getUserId();

      if (!userId) {
        alert(
          "Please login first"
        );

        navigate("/login");

        return;
      }

      // -----------------------------------------------
      // CART CHECK
      // -----------------------------------------------

      if (!cartItems.length) {
        alert(
          "Cart is empty"
        );

        navigate("/shop");

        return;
      }

      // -----------------------------------------------
      // FORM VALIDATION
      // -----------------------------------------------

      if (
        !formData.name.trim() ||
        !formData.phone.trim() ||
        !formData.address.trim() ||
        !formData.city.trim() ||
        !formData.state.trim() ||
        !formData.pincode.trim()
      ) {
        alert(
          "Please fill all delivery details"
        );

        return;
      }

      if (
        !/^[0-9]{10}$/.test(
          formData.phone
        )
      ) {
        alert(
          "Please enter a valid 10 digit phone number"
        );

        return;
      }

      if (
        !/^[0-9]{6}$/.test(
          formData.pincode
        )
      ) {
        alert(
          "Please enter a valid 6 digit pincode"
        );

        return;
      }

      // -----------------------------------------------
      // START ORDER
      // -----------------------------------------------

      try {
        setLoading(true);

        if (
          paymentMethod ===
          "COD"
        ) {
          await placeCODOrder(
            userId
          );

          return;
        }

        if (
          paymentMethod ===
          "ONLINE"
        ) {
          await startOnlinePayment(
            userId
          );

          return;
        }

        throw new Error(
          "Invalid payment method"
        );
      } catch (error) {
        console.error(
          "CHECKOUT ERROR:",
          error.response?.data ||
            error.message
        );

        alert(
          error.response?.data
            ?.message ||
            error.message ||
            "Order failed"
        );

        setLoading(false);
      }
    };

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (!cartItems.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full">

          <div className="text-6xl mb-5">
            🛒
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Please add products before
            checkout.
          </p>

          <button
            onClick={() =>
              navigate("/shop")
            }
            className="
              mt-6
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:bg-gray-800
              transition
            "
          >
            Continue Shopping
          </button>

        </div>
      </div>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-3
        sm:px-5
        md:px-8
        lg:px-10
        py-8
        sm:py-10
        lg:py-12
      "
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-7 sm:mb-10">

        <p
          className="
            text-yellow-600
            uppercase
            tracking-[0.2em]
            text-xs
            sm:text-sm
            font-semibold
          "
        >
          Secure Checkout
        </p>

        <h1
          className="
            text-3xl
            sm:text-4xl
            lg:text-5xl
            font-bold
            mt-2
          "
        >
          Checkout
        </h1>

        <p
          className="
            text-gray-500
            mt-2
            text-sm
            sm:text-base
          "
        >
          Complete your order and choose
          your payment method.
        </p>

      </div>

      {/* =================================================
          FORM
      ================================================= */}

      <form
        onSubmit={
          handlePlaceOrder
        }
        className="
          grid
          grid-cols-1
          lg:grid-cols-3
          gap-5
          sm:gap-6
          lg:gap-8
        "
      >

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div className="lg:col-span-2 space-y-5 sm:space-y-6">

          {/* =================================================
              DELIVERY ADDRESS
          ================================================= */}

          <div
            className="
              bg-white
              border
              rounded-2xl
              p-4
              sm:p-6
              shadow-sm
            "
          >

            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Delivery Address
            </h2>

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-4
              "
            >

              {/* NAME */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={
                    handleChange
                  }
                  required
                  className="
                    w-full
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    focus:ring-2
                    focus:ring-yellow-400
                    focus:border-yellow-400
                  "
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10 digit number"
                  value={formData.phone}
                  onChange={
                    handleChange
                  }
                  required
                  maxLength="10"
                  pattern="[0-9]{10}"
                  className="
                    w-full
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    focus:ring-2
                    focus:ring-yellow-400
                    focus:border-yellow-400
                  "
                />
              </div>

              {/* ADDRESS */}

              <div className="md:col-span-2">

                <label className="block text-sm font-semibold mb-2">
                  Complete Address
                </label>

                <textarea
                  name="address"
                  placeholder="House No, Street, Area"
                  value={
                    formData.address
                  }
                  onChange={
                    handleChange
                  }
                  required
                  rows="3"
                  className="
                    w-full
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    resize-none
                    focus:ring-2
                    focus:ring-yellow-400
                    focus:border-yellow-400
                  "
                />

              </div>

              {/* CITY */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={
                    formData.city
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="
                    w-full
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    focus:ring-2
                    focus:ring-yellow-400
                  "
                />

              </div>

              {/* STATE */}

              <div>

                <label className="block text-sm font-semibold mb-2">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={
                    formData.state
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="
                    w-full
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    focus:ring-2
                    focus:ring-yellow-400
                  "
                />

              </div>

              {/* PINCODE */}

              <div className="md:col-span-2">

                <label className="block text-sm font-semibold mb-2">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  placeholder="6 digit pincode"
                  value={
                    formData.pincode
                  }
                  onChange={
                    handleChange
                  }
                  required
                  maxLength="6"
                  pattern="[0-9]{6}"
                  className="
                    w-full
                    md:w-1/2
                    border
                    border-gray-300
                    p-3
                    sm:p-4
                    rounded-xl
                    outline-none
                    focus:ring-2
                    focus:ring-yellow-400
                  "
                />

              </div>

            </div>

          </div>

          {/* =================================================
              PAYMENT
          ================================================= */}

          <div
            className="
              bg-white
              border
              rounded-2xl
              p-4
              sm:p-6
              shadow-sm
            "
          >

            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Payment Method
            </h2>

            {/* COD */}

            <div
              onClick={() =>
                !loading &&
                setPaymentMethod(
                  "COD"
                )
              }
              className={`
                cursor-pointer
                border-2
                rounded-xl
                p-4
                sm:p-5
                mb-4
                transition
                ${
                  paymentMethod ===
                  "COD"
                    ? "border-black bg-gray-100"
                    : "border-gray-300 hover:border-gray-500"
                }
              `}
            >

              <div className="flex items-start gap-3 sm:gap-4">

                <input
                  type="radio"
                  checked={
                    paymentMethod ===
                    "COD"
                  }
                  onChange={() =>
                    setPaymentMethod(
                      "COD"
                    )
                  }
                  className="
                    w-5
                    h-5
                    mt-1
                    accent-black
                  "
                />

                <div>

                  <h3
                    className="
                      text-base
                      sm:text-lg
                      font-bold
                    "
                  >
                    💵 Cash on Delivery
                  </h3>

                  <p
                    className="
                      text-gray-500
                      text-sm
                      mt-1
                    "
                  >
                    Pay when your order arrives.
                  </p>

                </div>

              </div>

            </div>

            {/* ONLINE */}

            <div
              onClick={() =>
                !loading &&
                setPaymentMethod(
                  "ONLINE"
                )
              }
              className={`
                cursor-pointer
                border-2
                rounded-xl
                p-4
                sm:p-5
                transition
                ${
                  paymentMethod ===
                  "ONLINE"
                    ? "border-black bg-gray-100"
                    : "border-gray-300 hover:border-gray-500"
                }
              `}
            >

              <div className="flex items-start gap-3 sm:gap-4">

                <input
                  type="radio"
                  checked={
                    paymentMethod ===
                    "ONLINE"
                  }
                  onChange={() =>
                    setPaymentMethod(
                      "ONLINE"
                    )
                  }
                  className="
                    w-5
                    h-5
                    mt-1
                    accent-black
                  "
                />

                <div>

                  <h3
                    className="
                      text-base
                      sm:text-lg
                      font-bold
                    "
                  >
                    📱 Online Payment
                  </h3>

                  <p
                    className="
                      text-gray-500
                      text-sm
                      mt-1
                    "
                  >
                    Pay securely using Razorpay.
                  </p>

                </div>

              </div>

              {/* ONLINE METHODS */}

              {paymentMethod ===
                "ONLINE" && (
                <div
                  className="
                    grid
                    grid-cols-2
                    sm:grid-cols-4
                    gap-3
                    mt-5
                  "
                >

                  <div
                    className="
                      border
                      rounded-xl
                      p-3
                      sm:p-4
                      text-center
                      bg-white
                    "
                  >
                    <div className="text-xl sm:text-2xl">
                      📱
                    </div>

                    <p className="font-semibold text-xs sm:text-sm mt-1">
                      Google Pay
                    </p>
                  </div>

                  <div
                    className="
                      border
                      rounded-xl
                      p-3
                      sm:p-4
                      text-center
                      bg-white
                    "
                  >
                    <div className="text-xl sm:text-2xl">
                      📲
                    </div>

                    <p className="font-semibold text-xs sm:text-sm mt-1">
                      PhonePe
                    </p>
                  </div>

                  <div
                    className="
                      border
                      rounded-xl
                      p-3
                      sm:p-4
                      text-center
                      bg-white
                    "
                  >
                    <div className="text-xl sm:text-2xl">
                      💳
                    </div>

                    <p className="font-semibold text-xs sm:text-sm mt-1">
                      Card
                    </p>
                  </div>

                  <div
                    className="
                      border
                      rounded-xl
                      p-3
                      sm:p-4
                      text-center
                      bg-white
                    "
                  >
                    <div className="text-xl sm:text-2xl">
                      🏦
                    </div>

                    <p className="font-semibold text-xs sm:text-sm mt-1">
                      Net Banking
                    </p>
                  </div>

                </div>
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            RIGHT - ORDER SUMMARY
        ================================================= */}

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
              shadow-sm
            "
          >

            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Order Summary
            </h2>

            {/* PRODUCTS */}

            <div className="space-y-3">

              {cartItems.map(
                (item, index) => {
                  const product =
                    getProduct(item);

                  const price =
                    Number(
                      product?.price || 0
                    );

                  const quantity =
                    Number(
                      item?.quantity || 1
                    );

                  return (
                    <div
                      key={
                        product?._id ||
                        index
                      }
                      className="
                        flex
                        items-start
                        justify-between
                        gap-3
                        text-sm
                      "
                    >

                      <span className="text-gray-600 line-clamp-2">
                        {product?.pName ||
                          "Product"}{" "}
                        × {quantity}
                      </span>

                      <span
                        className="
                          font-bold
                          whitespace-nowrap
                        "
                      >
                        ₹
                        {price *
                          quantity}
                      </span>

                    </div>
                  );
                }
              )}

            </div>

            {/* PRICE */}

            <div
              className="
                border-t
                pt-5
                mt-5
              "
            >

              <div
                className="
                  flex
                  justify-between
                  mb-3
                  text-sm
                  sm:text-base
                "
              >

                <span>
                  Subtotal
                </span>

                <span>
                  ₹{subtotal}
                </span>

              </div>

              <div
                className="
                  flex
                  justify-between
                  mb-3
                  text-sm
                  sm:text-base
                "
              >

                <span>
                  Delivery
                </span>

                <span
                  className={
                    delivery === 0
                      ? "text-green-600 font-semibold"
                      : ""
                  }
                >
                  {delivery === 0
                    ? "FREE"
                    : `₹${delivery}`}
                </span>

              </div>

              <div
                className="
                  border-t
                  pt-4
                  flex
                  justify-between
                  text-lg
                  sm:text-xl
                  font-bold
                "
              >

                <span>
                  Total
                </span>

                <span>
                  ₹{total}
                </span>

              </div>

            </div>

            {/* SELECTED PAYMENT */}

            <div
              className="
                mt-5
                bg-white
                border
                rounded-xl
                p-4
              "
            >

              <p
                className="
                  text-xs
                  sm:text-sm
                  text-gray-500
                "
              >
                Selected Payment
              </p>

              <p
                className="
                  font-bold
                  mt-1
                  text-sm
                  sm:text-base
                "
              >
                {paymentMethod ===
                "COD"
                  ? "💵 Cash on Delivery"
                  : "📱 Online Payment"}
              </p>

            </div>

            {/* ORDER BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                mt-6
                bg-black
                text-white
                py-3
                sm:py-4
                rounded-xl
                font-bold
                text-sm
                sm:text-base
                hover:bg-gray-800
                transition
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading
                ? "Processing..."
                : paymentMethod ===
                  "COD"
                ? "Place COD Order"
                : `Pay ₹${total} Now`}
            </button>

          </div>

        </div>

      </form>

    </div>
  );
}

export default CheckOut;