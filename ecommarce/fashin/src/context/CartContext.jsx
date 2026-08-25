import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";

const CartContext = createContext();

// =====================================================
// LIVE BACKEND API
// =====================================================

const API = "https://fashion-3-w0ee.onrender.com/api/cart";

// =====================================================
// CART PROVIDER
// =====================================================

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // ===================================================
  // GET USER ID
  // ===================================================

  const getUserId = () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      return (
        user?._id ||
        user?.id ||
        localStorage.getItem("userId")
      );
    } catch (error) {
      return localStorage.getItem("userId");
    }
  };

  // ===================================================
  // GET CART
  // ===================================================

  const fetchCart = async () => {
    const userId = getUserId();

    if (!userId) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `${API}/${userId}`
      );

      console.log(
        "CART API RESPONSE:",
        response.data
      );

      if (response.data.success) {
        setCartItems(
          response.data.cart?.items || []
        );
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error(
        "GET CART ERROR:",
        error.response?.data ||
          error.message
      );

      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // ADD TO CART
  // ===================================================

  const addToCart = async (
    productId,
    quantity = 1,
    selectedSize = ""
  ) => {
    const userId = getUserId();

    if (!userId) {
      alert("Please login first");
      return false;
    }

    if (!productId) {
      alert("Product ID is missing");
      return false;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API}/add`,
        {
          userId,
          productId,
          quantity,
          selectedSize,
        }
      );

      console.log(
        "ADD CART RESPONSE:",
        response.data
      );

      if (response.data.success) {
        setCartItems(
          response.data.cart?.items || []
        );

        return true;
      }

      alert(
        response.data.message ||
          "Unable to add product"
      );

      return false;
    } catch (error) {
      console.error(
        "ADD CART ERROR:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to add product"
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // UPDATE QUANTITY
  // ===================================================

  const updateQuantity = async (
    productId,
    action,
    selectedSize = ""
  ) => {
    const userId = getUserId();

    if (!userId) {
      alert("Please login first");
      return;
    }

    const currentItem = cartItems.find(
      (item) =>
        item.productId?._id === productId &&
        item.selectedSize === selectedSize
    );

    if (!currentItem) {
      return;
    }

    let newQuantity =
      Number(currentItem.quantity);

    if (action === "increase") {
      newQuantity += 1;
    }

    if (action === "decrease") {
      newQuantity -= 1;
    }

    if (newQuantity < 1) {
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        `${API}/update`,
        {
          userId,
          productId,
          quantity: newQuantity,
          selectedSize,
        }
      );

      console.log(
        "UPDATE CART RESPONSE:",
        response.data
      );

      if (response.data.success) {
        setCartItems(
          response.data.cart?.items || []
        );
      } else {
        alert(
          response.data.message ||
            "Unable to update quantity"
        );
      }
    } catch (error) {
      console.error(
        "UPDATE QUANTITY ERROR:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to update quantity"
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // REMOVE FROM CART
  // ===================================================

  const removeFromCart = async (
    productId,
    selectedSize = ""
  ) => {
    const userId = getUserId();

    if (!userId) {
      return;
    }

    try {
      setLoading(true);

      const response = await axios.delete(
        `${API}/remove`,
        {
          data: {
            userId,
            productId,
            selectedSize,
          },
        }
      );

      console.log(
        "REMOVE CART RESPONSE:",
        response.data
      );

      if (response.data.success) {
        setCartItems(
          response.data.cart?.items || []
        );
      } else {
        alert(
          response.data.message ||
            "Unable to remove product"
        );
      }
    } catch (error) {
      console.error(
        "REMOVE CART ERROR:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to remove product"
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // CLEAR CART LOCAL
  // ===================================================

  const clearCart = () => {
    setCartItems([]);
  };

  // ===================================================
  // LOAD CART WHEN LOGIN
  // ===================================================

  useEffect(() => {
    fetchCart();
  }, []);

  // ===================================================
  // PROVIDER
  // ===================================================

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        fetchCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// =====================================================
// USE CART
// =====================================================

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
};