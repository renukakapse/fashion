import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const [status, setStatus] =
    useState("");

  const [trackingNumber, setTrackingNumber] =
    useState("");

  const [courierName, setCourierName] =
    useState("");

  const API =
    "http://localhost:5000/api/order";

  const getOrders = async () => {

    try {

      setLoading(true);

      const response =
        await axios.get(
          `${API}/admin/all`
        );

      setOrders(
        response.data?.orders || []
      );

    } catch (error) {

      console.error(
        "GET ORDERS ERROR:",
        error.response?.data ||
        error.message
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const openUpdate = (order) => {

    setSelectedOrder(order);

    setStatus(
      order.orderStatus || "Pending"
    );

    setTrackingNumber(
      order.trackingNumber || ""
    );

    setCourierName(
      order.courierName || ""
    );
  };

  const updateStatus = async () => {

    if (!selectedOrder?._id) {
      alert("Invalid order ID");
      return;
    }

    try {

      const response =
        await axios.put(
          `${API}/admin/${selectedOrder._id}/status`,
          {
            orderStatus: status,
            trackingNumber,
            courierName,
          }
        );

      if (!response.data?.success) {
        alert(
          response.data?.message ||
          "Update failed"
        );
        return;
      }

      alert(
        "Order status updated successfully"
      );

      setSelectedOrder(null);

      getOrders();

    } catch (error) {

      console.error(
        "UPDATE ERROR:",
        error.response?.data ||
        error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to update order"
      );
    }
  };

  const statusClass = (value) => {

    if (value === "Delivered")
      return "bg-green-100 text-green-700";

    if (value === "Cancelled")
      return "bg-red-100 text-red-700";

    if (value === "Shipped")
      return "bg-blue-100 text-blue-700";

    if (value === "Out for Delivery")
      return "bg-purple-100 text-purple-700";

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {

    return (
      <div className="p-10 text-center">
        Loading orders...
      </div>
    );
  }

  return (
    <div>

      <div className="flex justify-between items-center mb-7">

        <div>
          <h1 className="text-3xl font-bold">
            Orders
          </h1>

          <p className="text-gray-500 mt-1">
            Manage customer orders
          </p>
        </div>

        <button
          onClick={getOrders}
          className="
            bg-black
            text-white
            px-5 py-3
            rounded-xl
          "
        >
          Refresh
        </button>

      </div>

      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  Order ID
                </th>

                <th className="text-left p-4">
                  Customer
                </th>

                <th className="text-left p-4">
                  Amount
                </th>

                <th className="text-left p-4">
                  Payment
                </th>

                <th className="text-left p-4">
                  Status
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center p-10 text-gray-500"
                  >
                    No orders found
                  </td>

                </tr>

              ) : (

                orders.map((order) => (

                  <tr
                    key={order._id}
                    className="border-t"
                  >

                    <td className="p-4">

                      <span className="font-mono text-xs">
                        {order._id}
                      </span>

                    </td>

                    <td className="p-4">

                      <p className="font-semibold">
                        {order.shippingAddress?.name ||
                          "Customer"}
                      </p>

                      <p className="text-sm text-gray-500">
                        {order.shippingAddress?.phone ||
                          ""}
                      </p>

                    </td>

                    <td className="p-4 font-bold">
                      ₹{order.totalAmount}
                    </td>

                    <td className="p-4">

                      <span className="font-semibold">
                        {order.paymentMethod}
                      </span>

                      <p className="text-xs text-gray-500">
                        {order.paymentStatus}
                      </p>

                    </td>

                    <td className="p-4">

                      <span
                        className={`
                          px-3 py-1
                          rounded-full
                          text-xs
                          font-semibold
                          ${statusClass(
                            order.orderStatus
                          )}
                        `}
                      >
                        {order.orderStatus ||
                          "Pending"}
                      </span>

                    </td>

                    <td className="p-4">

                      <button
                        onClick={() =>
                          openUpdate(order)
                        }
                        className="
                          bg-black
                          text-white
                          px-4 py-2
                          rounded-lg
                          text-sm
                        "
                      >
                        Update
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* UPDATE MODAL */}

      {selectedOrder && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-[100]
            p-5
          "
        >

          <div
            className="
              bg-white
              rounded-2xl
              p-7
              w-full
              max-w-lg
            "
          >

            <div className="flex justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Update Order
              </h2>

              <button
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="text-xl"
              >
                ✕
              </button>

            </div>

            <p className="text-sm text-gray-500 mb-5">
              Order ID:
            </p>

            <p className="font-mono text-xs break-all mb-6">
              {selectedOrder._id}
            </p>

            {/* STATUS */}

            <label className="block font-semibold mb-2">
              Order Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              className="
                w-full
                border
                rounded-xl
                px-4 py-3
                mb-5
              "
            >

              <option value="Pending">
                Pending
              </option>

              <option value="Confirmed">
                Confirmed
              </option>

              <option value="Shipped">
                Shipped
              </option>

              <option value="Out for Delivery">
                Out for Delivery
              </option>

              <option value="Delivered">
                Delivered
              </option>

              <option value="Cancelled">
                Cancelled
              </option>

            </select>

            {/* COURIER */}

            <label className="block font-semibold mb-2">
              Courier Name
            </label>

            <input
              value={courierName}
              onChange={(e) =>
                setCourierName(
                  e.target.value
                )
              }
              placeholder="e.g. Delhivery"
              className="
                w-full
                border
                rounded-xl
                px-4 py-3
                mb-5
              "
            />

            {/* TRACKING */}

            <label className="block font-semibold mb-2">
              Tracking Number
            </label>

            <input
              value={trackingNumber}
              onChange={(e) =>
                setTrackingNumber(
                  e.target.value
                )
              }
              placeholder="Enter tracking number"
              className="
                w-full
                border
                rounded-xl
                px-4 py-3
                mb-6
              "
            />

            <button
              onClick={updateStatus}
              className="
                w-full
                bg-black
                text-white
                py-3
                rounded-xl
                font-bold
              "
            >
              Save Status
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminOrders;