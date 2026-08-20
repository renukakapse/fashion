import React from "react";
import { Outlet, Navigate } from "react-router-dom";

import AdminNavbar from "../component/Navbar";

function AdminPanel() {

  const admin = localStorage.getItem("admin");

  // Login नसेल तर Login page

  if (!admin) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <AdminNavbar />

      <main>
        <Outlet />
      </main>

    </div>
  );
}

export default AdminPanel;