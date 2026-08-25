import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";

// ================= COMPONENTS =================

import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

// ================= ADMIN AUTH =================

import AdminRegister from "./pages/AdminRegister";
import AdminLogin from "./pages/AdminLogin";

// ================= ADMIN =================

import AdminPanel from "./pages/AdminPanel";
import AdminDashboard from "./pages/AdminDashboard";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";
import SaleChart from "./pages/SaleChart";

// ================= PRODUCTS =================

import AdminProduct from "./pages/AdminProduct";
import AddProduct from "./pages/AddProduct";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>

        <Routes>

          {/* ================================================= */}
          {/* HOME */}
          {/* ================================================= */}

          <Route
            path="/"
            element={
              <>
                <Navbar />

                <main className="min-h-[70vh]">
                  <div className="p-10 text-center">

                    <h1 className="text-4xl font-bold">
                      Welcome to E-Commerce
                    </h1>

                    <p className="mt-4 text-gray-600">
                      Your shopping website
                    </p>

                  </div>
                </main>

                <Footer />
              </>
            }
          />

          {/* ================================================= */}
          {/* ADMIN REGISTER */}
          {/* ================================================= */}

          <Route
            path="/admin/register"
            element={<AdminRegister />}
          />

          {/* ================================================= */}
          {/* ADMIN LOGIN */}
          {/* ================================================= */}

          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* ================================================= */}
          {/* ADMIN PANEL */}
          {/* ================================================= */}

          <Route
            path="/admin"
            element={<AdminPanel />}
          >

            {/* /admin -> /admin/dashboard */}

            <Route
              index
              element={
                <Navigate
                  to="/admin/dashboard"
                  replace
                />
              }
            />

            {/* ================================================= */}
            {/* DASHBOARD */}
            {/* ================================================= */}

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            {/* ================================================= */}
            {/* PRODUCTS */}
            {/* IMPORTANT */}
            {/* ================================================= */}

            <Route
              path="products"
              element={<AdminProduct />}
            />

            {/* ================================================= */}
            {/* ADD PRODUCT */}
            {/* ================================================= */}

            <Route
              path="AddProduct"
              element={<AddProduct />}
            />

            <Route
              path="add-product"
              element={<AddProduct />}
            />

            {/* ================================================= */}
            {/* ORDERS */}
            {/* ================================================= */}

            <Route
              path="orders"
              element={<AdminOrders />}
            />

            {/* ================================================= */}
            {/* USERS */}
            {/* ================================================= */}

            <Route
              path="users"
              element={<AdminUsers />}
            />

            {/* ================================================= */}
            {/* SALES */}
            {/* ================================================= */}

            <Route
              path="sales"
              element={<SaleChart />}
            />

          </Route>

          {/* ================================================= */}
          {/* OLD PANEL URL */}
          {/* ================================================= */}

          <Route
            path="/admin/panel"
            element={
              <Navigate
                to="/admin/dashboard"
                replace
              />
            }
          />

          {/* ================================================= */}
          {/* 404 */}
          {/* ================================================= */}

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />

        </Routes>

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;