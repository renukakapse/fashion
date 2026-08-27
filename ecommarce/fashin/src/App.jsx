import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./pages/Hero";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";

import Profile from "./pages/User/Profile";
import Login from "./pages/User/Login";
import Register from "./pages/User/Register";

import Cart from "./pages/Order/Cart";
import Checkout from "./pages/Order/Checkout";
import Orders from "./pages/Order/Orders";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>

        <Navbar />

        <Routes>

          {/* =====================================================
              HOME
          ===================================================== */}
          <Route
            path="/"
            element={<Hero />}
          />

          {/* =====================================================
              ALL PRODUCTS
          ===================================================== */}
          <Route
            path="/shop"
            element={<Shop />}
          />

          {/* =====================================================
              MEN
          ===================================================== */}
          <Route
            path="/men"
            element={<Shop />}
          />

          <Route
            path="/men/:subcategory"
            element={<Shop />}
          />

          {/* =====================================================
              WOMEN
          ===================================================== */}
          <Route
            path="/women"
            element={<Shop />}
          />

          <Route
            path="/women/:subcategory"
            element={<Shop />}
          />

          {/* =====================================================
              KIDS
          ===================================================== */}
          <Route
            path="/kids"
            element={<Shop />}
          />

          <Route
            path="/kids/:subcategory"
            element={<Shop />}
          />

          {/* =====================================================
              PRODUCT DETAILS
          ===================================================== */}
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* =====================================================
              USER
          ===================================================== */}
          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* =====================================================
              ORDER
          ===================================================== */}
          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          {/* =====================================================
              FALLBACK
          ===================================================== */}
          <Route
            path="*"
            element={<Hero />}
          />

        </Routes>

        <Footer />

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;