import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  const loadData = async () => {
    try {

      const productResponse =
        await axios.get(
          "http://localhost:5000/api/product/getallproduct"
        );

      setProducts(
        productResponse.data?.products || []
      );

      const orderResponse =
        await axios.get(
          "http://localhost:5000/api/order/admin/all"
        );

      setOrders(
        orderResponse.data?.orders || []
      );

      const userResponse =
        await axios.get(
          "http://localhost:5000/api/admin/users/getall"
        );

      setUsers(
        userResponse.data?.users || []
      );

    } catch (error) {

      console.error(
        "Dashboard error:",
        error.response?.data || error.message
      );

    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const revenue = orders
    .filter(
      (order) =>
        order.paymentStatus === "Paid" ||
        order.orderStatus === "Delivered"
    )
    .reduce(
      (sum, order) =>
        sum + Number(order.totalAmount || 0),
      0
    );

  const pendingOrders = orders.filter(
    (order) =>
      order.orderStatus === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) =>
      order.orderStatus === "Delivered"
  ).length;

  const lowStock = products.filter(
    (product) =>
      Number(product.stock) < 10
  ).length;

  const cards = [
    {
      title: "Total Products",
      value: products.length,
      icon: "📦",
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: "🛒",
    },
    {
      title: "Total Users",
      value: users.length,
      icon: "👥",
    },
    {
      title: "Revenue",
      value: `₹${revenue}`,
      icon: "💰",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: "⏳",
    },
    {
      title: "Delivered",
      value: deliveredOrders,
      icon: "✅",
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: "⚠️",
    },
  ];

  return (
    <div>

      <h1 className="text-3xl font-bold mb-7">
        Dashboard
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {cards.map((card) => (
          <div
            key={card.title}
            className="
              bg-white
              rounded-2xl
              border
              p-6
              shadow-sm
            "
          >

            <div className="flex justify-between">

              <div>
                <p className="text-gray-500">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>

              <span className="text-3xl">
                {card.icon}
              </span>

            </div>

          </div>
        ))}

      </div>

      {/* RECENT ORDERS */}

      <div className="bg-white border rounded-2xl mt-8 overflow-hidden">

        <div className="p-6 border-b">

          <h2 className="text-xl font-bold">
            Recent Orders
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>
                <th className="text-left p-4">
                  Order ID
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
              </tr>

            </thead>

            <tbody>

              {orders
                .slice(0, 5)
                .map((order) => (

                  <tr
                    key={order._id}
                    className="border-t"
                  >

                    <td className="p-4 font-mono text-sm">
                      {order._id}
                    </td>

                    <td className="p-4 font-semibold">
                      ₹{order.totalAmount}
                    </td>

                    <td className="p-4">
                      {order.paymentMethod}
                    </td>

                    <td className="p-4">
                      {order.orderStatus}
                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;