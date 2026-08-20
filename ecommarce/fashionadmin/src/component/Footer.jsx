import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-5 py-10 text-center">
        <h2 className="text-xl font-bold">
          E-Commerce
        </h2>

        <p className="text-gray-400 mt-2">
          Your trusted online fashion store.
        </p>

        <p className="text-gray-500 text-sm mt-5">
          © {new Date().getFullYear()} E-Commerce. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;