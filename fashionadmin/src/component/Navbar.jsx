import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      
      <h1 className="text-2xl font-bold">
        Admin Panel
      </h1>

      <div className="flex items-center gap-6">

        <Link
          to="/admin/dashboard"
          className="hover:text-blue-400"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="hover:text-blue-400"
        >
          Products
        </Link>
        <Link
          to="/admin/AddProduct"
          className="hover:text-blue-400"
        >
          AddPoduct
        </Link>

        <Link
          to="/admin/orders"
          className="hover:text-blue-400"
        >
          Orders
        </Link>

        <Link
          to="/admin/users"
          className="hover:text-blue-400"
        >
          Users
        </Link>

        <Link
          to="/admin/sales"
          className="hover:text-blue-400"
        >
          Sales
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;