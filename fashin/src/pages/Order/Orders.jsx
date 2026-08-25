import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // BACKEND API
  // =====================================================

  const API =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000";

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
        const user = JSON.parse(currentUser);

        return (
          user?._id ||
          user?.id ||
          user?.userId ||
          null
        );
      } catch {
        return null;
      }
    }

    // Extra support if your login stores "user"
    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);

        return (
          user?._id ||
          user?.id ||
          user?.userId ||
          null
        );
      } catch {
        return null;
      }
    }

    return null;
  };

  // =====================================================
  // FETCH ORDERS
  // =====================================================

  const fetchOrders = async () => {
    try {
      const userId = getUserId();

      if (!userId) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        `${API}/api/order/user/${userId}`
      );

      console.log(
        "ORDERS:",
        response.data
      );

      if (response.data?.success) {
        setOrders(
          response.data.orders || []
        );
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error(
        "ORDERS ERROR:",
        error.response?.data ||
          error.message
      );

      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD ORDERS
  // =====================================================

  useEffect(() => {
    fetchOrders();
  }, []);

  // =====================================================
  // STATUS
  // =====================================================

  const statuses = [
    "Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const getStatusIndex = (status) => {
    return statuses.indexOf(status);
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">

          <div className="w-12 h-12 sm:w-14 sm:h-14 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-500 text-sm sm:text-base mt-4">
            Loading orders...
          </p>

        </div>
      </div>
    );
  }

  // =====================================================
  // EMPTY
  // =====================================================

  if (!orders.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center max-w-md w-full">

          <div className="text-6xl sm:text-7xl mb-5">
            📦
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            No Orders Yet
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            You haven't placed any orders yet.
          </p>

          <button
            onClick={() =>
              navigate("/shop")
            }
            className="mt-6 bg-black text-white px-6 sm:px-7 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Start Shopping
          </button>

        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">

      {/* HEADER */}

      <div className="mb-7 sm:mb-10">

        <p className="text-yellow-600 uppercase tracking-widest text-xs sm:text-sm font-semibold">
          Your Shopping
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-1">
          My Orders
        </h1>

        <p className="text-gray-500 text-sm sm:text-base mt-2">
          Track and manage your orders
        </p>

      </div>

      {/* ORDERS */}

      <div className="space-y-5 sm:space-y-8">

        {orders.map((order) => {

          const status =
            order.orderStatus ||
            "Pending";

          const currentIndex =
            getStatusIndex(status);

          return (
            <div
              key={order._id}
              className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-md transition"
            >

              {/* ORDER HEADER */}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

                {/* ORDER ID */}

                <div className="min-w-0">

                  <p className="text-xs sm:text-sm text-gray-500">
                    Order ID
                  </p>

                  <p className="font-bold text-sm sm:text-base break-all mt-1">
                    #{order._id}
                  </p>

                </div>

                {/* DATE */}

                <div>

                  <p className="text-xs sm:text-sm text-gray-500">
                    Order Date
                  </p>

                  <p className="font-semibold text-sm sm:text-base mt-1">
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString()
                      : "N/A"}
                  </p>

                </div>

                {/* PAYMENT */}

                <div>

                  <p className="text-xs sm:text-sm text-gray-500">
                    Payment
                  </p>

                  <p className="font-semibold text-sm sm:text-base mt-1 break-words">
                    {order.paymentMethod ||
                      "N/A"}
                  </p>

                </div>

                {/* AMOUNT */}

                <div>

                  <p className="text-xs sm:text-sm text-gray-500">
                    Amount
                  </p>

                  <p className="text-xl sm:text-2xl font-bold mt-1">
                    ₹{order.totalAmount || 0}
                  </p>

                </div>

              </div>

              {/* PRODUCTS */}

              <div className="border-t mt-5 sm:mt-6 pt-5 sm:pt-6">

                <h2 className="text-lg sm:text-xl font-bold mb-4">
                  Ordered Products
                </h2>

                <div className="space-y-3 sm:space-y-4">

                  {order.items?.map(
                    (item, index) => (

                      <div
                        key={index}
                        className="bg-gray-50 rounded-xl p-3 sm:p-4"
                      >

                        <div className="flex items-center justify-between gap-3">

                          {/* PRODUCT INFO */}

                          <div className="min-w-0 flex-1">

                            <p className="font-semibold text-sm sm:text-base break-words">
                              {item.name ||
                                "Product"}
                            </p>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                              Qty:{" "}
                              {item.quantity ||
                                1}

                              {item.selectedSize &&
                                ` | Size: ${item.selectedSize}`}
                            </p>

                          </div>

                          {/* PRICE */}

                          <p className="font-semibold text-sm sm:text-base whitespace-nowrap">

                            ₹
                            {(Number(
                              item.price
                            ) || 0) *
                              (Number(
                                item.quantity
                              ) || 1)}

                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

              {/* TRACKING */}

              <div className="border-t mt-5 sm:mt-6 pt-6 sm:pt-7">

                <h2 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8">
                  Order Tracking
                </h2>

                {status === "Cancelled" ? (

                  <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl font-semibold text-sm sm:text-base">
                    ❌ Order Cancelled
                  </div>

                ) : (

                  <div className="relative w-full">

                    {/* TRACKING LINE */}

                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-1 bg-gray-200 rounded-full"></div>

                    <div
                      className="absolute top-4 sm:top-5 left-[10%] h-1 bg-green-500 rounded-full transition-all duration-500"
                      style={{
                        width:
                          currentIndex >= 0
                            ? `${(currentIndex / 3) * 80}%`
                            : "0%",
                      }}
                    ></div>

                    {/* TRACKING ITEMS */}

                    <div className="relative grid grid-cols-4">

                      {statuses.map(
                        (
                          itemStatus,
                          index
                        ) => {

                          const completed =
                            currentIndex >=
                            index;

                          return (
                            <div
                              key={
                                itemStatus
                              }
                              className="text-center min-w-0"
                            >

                              {/* CIRCLE */}

                              <div
                                className={`mx-auto w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm relative z-10 ${
                                  completed
                                    ? "bg-green-500 text-white"
                                    : "bg-gray-200 text-gray-500"
                                }`}
                              >
                                {completed
                                  ? "✓"
                                  : index + 1}
                              </div>

                              {/* LABEL */}

                              <p
                                className={`text-[10px] sm:text-xs md:text-sm mt-2 sm:mt-3 leading-tight px-1 ${
                                  completed
                                    ? "font-bold text-green-600"
                                    : "text-gray-500"
                                }`}
                              >
                                {itemStatus}
                              </p>

                            </div>
                          );
                        }
                      )}

                    </div>

                  </div>

                )}

              </div>

              {/* CURRENT STATUS */}

              <div className="mt-6 sm:mt-7 bg-gray-50 rounded-xl p-4 sm:p-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                  {/* STATUS */}

                  <div>

                    <p className="text-xs sm:text-sm text-gray-500">
                      Current Status
                    </p>

                    <p className="text-base sm:text-lg font-bold mt-1">
                      {status}
                    </p>

                  </div>

                  {/* TRACKING */}

                  {order.trackingNumber && (

                    <div>

                      <p className="text-xs sm:text-sm text-gray-500">
                        Tracking Number
                      </p>

                      <p className="font-bold text-sm sm:text-base mt-1 break-all">
                        {order.trackingNumber}
                      </p>

                    </div>

                  )}

                  {/* COURIER */}

                  {order.courierName && (

                    <div>

                      <p className="text-xs sm:text-sm text-gray-500">
                        Courier
                      </p>

                      <p className="font-bold text-sm sm:text-base mt-1">
                        {order.courierName}
                      </p>

                    </div>

                  )}

                </div>

              </div>

              {/* DELIVERED */}

              {status ===
                "Delivered" && (

                <div className="mt-5 bg-green-50 border border-green-200 rounded-xl p-4 sm:p-5">

                  <p className="text-green-700 font-bold text-base sm:text-lg">
                    🎉 Order Successfully
                    Delivered!
                  </p>

                  {order.deliveredAt && (

                    <p className="text-green-600 text-xs sm:text-sm mt-1">

                      Delivered on{" "}

                      {new Date(
                        order.deliveredAt
                      ).toLocaleDateString()}

                    </p>

                  )}

                </div>

              )}

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Orders;