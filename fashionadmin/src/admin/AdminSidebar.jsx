import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();

  const menu = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: "📊",
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: "📦",
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: "👥",
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: "🛒",
    },
  ];

  const logout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminToken");

    navigate("/admin/login");
  };

  return (
    <aside className="w-64 bg-black text-white min-h-screen sticky top-0">

      {/* LOGO */}

      <div className="p-6 border-b border-gray-800">

        <h1 className="text-2xl font-bold">
          Admin Panel
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          E-Commerce
        </p>

      </div>

      {/* MENU */}

      <nav className="p-4 space-y-2">

        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `
              flex items-center gap-3
              px-4 py-3
              rounded-xl
              transition
              ${
                isActive
                  ? "bg-white text-black"
                  : "text-gray-300 hover:bg-gray-800"
              }
              `
            }
          >
            <span className="text-xl">
              {item.icon}
            </span>

            <span className="font-semibold">
              {item.name}
            </span>
          </NavLink>
        ))}

      </nav>

      {/* BOTTOM */}

      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-800">

        <button
          onClick={logout}
          className="
            w-full
            bg-red-600
            hover:bg-red-700
            py-3
            rounded-xl
            font-bold
          "
        >
          🚪 Logout
        </button>

      </div>

    </aside>
  );
}

export default AdminSidebar;