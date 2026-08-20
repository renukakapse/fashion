import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white">

      {/* =====================================================
          NEWSLETTER
      ===================================================== */}

      <section className="text-center py-10 sm:py-12 md:py-14 px-4 border-b border-gray-700">

        <h2 className="text-2xl sm:text-3xl font-bold">
          Join Our Newsletter
        </h2>

        <p className="text-gray-300 mt-2 text-sm sm:text-base">
          Get updates on new arrivals & offers
        </p>

        <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-3 w-full max-w-xl mx-auto">

          <input
            type="email"
            placeholder="Enter email"
            className="w-full sm:flex-1 p-3 rounded-lg text-black outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-lg font-bold transition duration-300"
          >
            Subscribe
          </button>

        </div>

      </section>


      {/* =====================================================
          MAIN FOOTER CONTENT
      ===================================================== */}

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-8
          sm:gap-10
          lg:gap-12
          py-10
          sm:py-12
          px-5
          sm:px-8
          lg:px-10
        "
      >

        {/* =================================================
            ABOUT
        ================================================= */}

        <div className="text-center sm:text-left">

          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            About Us
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-7">
            ThreeMode Fashion is a modern e-commerce platform
            for Men, Women, and Kids fashion. We provide trendy
            clothes at best prices.
          </p>

        </div>


        {/* =================================================
            QUICK LINKS
        ================================================= */}

        <div className="text-center sm:text-left">

          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-300 text-sm sm:text-base">

            <li>
              <Link
                to="/"
                className="hover:text-yellow-400 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/shop"
                className="hover:text-yellow-400 transition"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                to="/profile"
                className="hover:text-yellow-400 transition"
              >
                Profile
              </Link>
            </li>

            <li>
              <Link
                to="/cart"
                className="hover:text-yellow-400 transition"
              >
                Cart
              </Link>
            </li>

          </ul>

        </div>


        {/* =================================================
            CONTACT
        ================================================= */}

        <div className="text-center sm:text-left">

          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            Contact Us
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-7">
            📍 Chhatrapati Sambhaji Nagar, Maharashtra
          </p>

          <a
            href="tel:+918888152671"
            className="text-gray-300 hover:text-yellow-400 block mt-3 text-sm sm:text-base transition"
          >
            📞 Call: +91 8888152671
          </a>

          <a
            href="mailto:kapserenuka32@gmail.com"
            className="text-gray-300 hover:text-yellow-400 block mt-3 break-all text-sm sm:text-base transition"
          >
            📧 Email: kapserenuka32@gmail.com
          </a>

        </div>

      </div>


      {/* =====================================================
          COPYRIGHT
      ===================================================== */}

      <div className="text-center text-gray-400 border-t border-gray-700 py-4 px-4">

        <p className="text-xs sm:text-sm md:text-base">
          © 2026 ThreeMode Fashion. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;