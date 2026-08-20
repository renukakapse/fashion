import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const { cartItems = [] } = useCart();

  const [openProfile, setOpenProfile] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [user, setUser] = useState(null);

  // =====================================================
  // LOAD USER
  // =====================================================

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (storedUser) {
      try {
        const currentUser = JSON.parse(storedUser);
        setUser(currentUser);
      } catch (error) {
        console.error("USER DATA ERROR:", error);
        setUser(null);
      }
    }
  }, []);

  // =====================================================
  // CART COUNT
  // =====================================================

  const cartCount = cartItems.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("currentUser");

    setUser(null);
    setOpenProfile(false);
    setOpenMenu(false);

    alert("Logout Successfully");

    navigate("/login");
  };

  // =====================================================
  // CLOSE MOBILE MENU
  // =====================================================

  const closeMenu = () => {
    setOpenMenu(false);
    setOpenProfile(false);
  };

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">

      {/* =================================================
          MAIN NAVBAR
      ================================================= */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">

          {/* =================================================
              LOGO
          ================================================= */}

          <Link
            to="/"
            onClick={closeMenu}
            className="
              text-xl
              sm:text-2xl
              lg:text-3xl
              font-bold
              whitespace-nowrap
              hover:text-yellow-400
              transition
            "
          >
            ThreeMode Fashion
          </Link>


          {/* =================================================
              DESKTOP MENU
          ================================================= */}

          <div className="hidden lg:flex items-center gap-7">

            {/* HOME */}

            <Link
              to="/"
              className="font-semibold hover:text-yellow-400 transition"
            >
              Home
            </Link>


            {/* SHOP */}

            <Link
              to="/shop"
              className="font-semibold hover:text-yellow-400 transition"
            >
              Shop
            </Link>


            {/* PROFILE */}

            <div className="relative">

              <button
                onClick={() =>
                  setOpenProfile(!openProfile)
                }
                className="flex items-center justify-center"
              >

                {user?.profile ? (

                  <img
                    src={user.profile}
                    alt="Profile"
                    className="
                      w-10
                      h-10
                      rounded-full
                      object-cover
                      border-2
                      border-white
                      hover:border-yellow-400
                      transition
                    "
                  />

                ) : (

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-gray-800
                      flex
                      items-center
                      justify-center
                      text-xl
                      hover:bg-gray-700
                      transition
                    "
                  >
                    🙍‍♂️
                  </div>

                )}

              </button>


              {/* PROFILE DROPDOWN */}

              {openProfile && (

                <div
                  className="
                    absolute
                    right-0
                    top-12
                    w-56
                    bg-white
                    rounded-2xl
                    shadow-2xl
                    overflow-hidden
                    text-black
                    border
                    border-gray-200
                  "
                >

                  <Link
                    to="/register"
                    onClick={() =>
                      setOpenProfile(false)
                    }
                    className="
                      block
                      px-5
                      py-3
                      hover:bg-gray-100
                      transition
                    "
                  >
                    Register
                  </Link>


                  <Link
                    to="/login"
                    onClick={() =>
                      setOpenProfile(false)
                    }
                    className="
                      block
                      px-5
                      py-3
                      hover:bg-gray-100
                      transition
                    "
                  >
                    Login
                  </Link>


                  <Link
                    to="/profile"
                    onClick={() =>
                      setOpenProfile(false)
                    }
                    className="
                      block
                      px-5
                      py-3
                      hover:bg-gray-100
                      transition
                    "
                  >
                    Profile
                  </Link>


                  <button
                    onClick={handleLogout}
                    className="
                      w-full
                      text-left
                      px-5
                      py-3
                      text-red-600
                      hover:bg-red-50
                      transition
                    "
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>


            {/* CART */}

            <button
              onClick={() => navigate("/cart")}
              className="
                relative
                text-2xl
                hover:scale-110
                transition
              "
            >
              🛒

              {cartCount > 0 && (

                <span
                  className="
                    absolute
                    -top-3
                    -right-3
                    bg-red-500
                    text-white
                    text-xs
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    flex
                    items-center
                    justify-center
                    font-bold
                  "
                >
                  {cartCount}
                </span>

              )}

            </button>

          </div>


          {/* =================================================
              MOBILE / TABLET RIGHT SIDE
          ================================================= */}

          <div className="flex lg:hidden items-center gap-3">

            {/* CART */}

            <button
              onClick={() => navigate("/cart")}
              className="
                relative
                text-2xl
                sm:text-3xl
                hover:scale-110
                transition
              "
            >
              🛒

              {cartCount > 0 && (

                <span
                  className="
                    absolute
                    -top-2
                    -right-2
                    bg-red-500
                    text-white
                    text-[10px]
                    sm:text-xs
                    min-w-[18px]
                    h-[18px]
                    sm:h-5
                    px-1
                    rounded-full
                    flex
                    items-center
                    justify-center
                    font-bold
                  "
                >
                  {cartCount}
                </span>

              )}

            </button>


            {/* HAMBURGER */}

            <button
              onClick={() =>
                setOpenMenu(!openMenu)
              }
              className="
                text-2xl
                sm:text-3xl
                p-1
                hover:text-yellow-400
                transition
              "
              aria-label="Toggle Menu"
            >
              {openMenu ? "✕" : "☰"}
            </button>

          </div>

        </div>


        {/* =================================================
            MOBILE / TABLET MENU
        ================================================= */}

        {openMenu && (

          <div
            className="
              lg:hidden
              border-t
              border-gray-700
              py-4
            "
          >

            <div className="flex flex-col gap-1">

              {/* HOME */}

              <Link
                to="/"
                onClick={closeMenu}
                className="
                  px-4
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-gray-800
                  hover:text-yellow-400
                  transition
                "
              >
                🏠 Home
              </Link>


              {/* SHOP */}

              <Link
                to="/shop"
                onClick={closeMenu}
                className="
                  px-4
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-gray-800
                  hover:text-yellow-400
                  transition
                "
              >
                🛍️ Shop
              </Link>


              {/* PROFILE */}

              <button
                onClick={() =>
                  setOpenProfile(!openProfile)
                }
                className="
                  w-full
                  flex
                  items-center
                  justify-between
                  px-4
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-gray-800
                  hover:text-yellow-400
                  transition
                "
              >

                <span>
                  👤 Profile
                </span>

                <span>
                  {openProfile ? "▲" : "▼"}
                </span>

              </button>


              {/* MOBILE PROFILE OPTIONS */}

              {openProfile && (

                <div className="ml-4 border-l-2 border-gray-700">

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="
                      block
                      px-5
                      py-2.5
                      text-gray-300
                      hover:text-yellow-400
                    "
                  >
                    Register
                  </Link>


                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="
                      block
                      px-5
                      py-2.5
                      text-gray-300
                      hover:text-yellow-400
                    "
                  >
                    Login
                  </Link>


                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="
                      block
                      px-5
                      py-2.5
                      text-gray-300
                      hover:text-yellow-400
                    "
                  >
                    My Profile
                  </Link>


                  <button
                    onClick={handleLogout}
                    className="
                      block
                      w-full
                      text-left
                      px-5
                      py-2.5
                      text-red-400
                      hover:text-red-300
                    "
                  >
                    Logout
                  </button>

                </div>

              )}


              {/* CART */}

              <button
                onClick={() => {
                  navigate("/cart");
                  closeMenu();
                }}
                className="
                  text-left
                  px-4
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-gray-800
                  hover:text-yellow-400
                  transition
                "
              >
                🛒 Cart

                {cartCount > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {cartCount}
                  </span>
                )}

              </button>

            </div>

          </div>

        )}

      </div>

    </nav>
  );
}

export default Navbar;