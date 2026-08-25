import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= INPUT CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= LOGIN =================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email.trim()) {
      setError("Please enter email");
      return;
    }

    if (!formData.password) {
      setError("Please enter password");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/admin/login",
        {
          email: formData.email,
          password: formData.password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("LOGIN RESPONSE:", response.data);

      if (response.data?.success) {

        // Backend admin information save
        // JWT cookie मध्ये save होतो

        if (response.data.admin) {
          localStorage.setItem(
            "admin",
            JSON.stringify(response.data.admin)
          );
        }

        // Dashboard ला जा

        navigate("/admin/dashboard");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err);

      setError(
        err.response?.data?.message ||
          "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* ================= TITLE ================= */}

          <div className="text-center mb-7">

            <h1 className="text-3xl font-bold text-gray-800">
              Admin Login
            </h1>

            <p className="text-gray-500 mt-2">
              Login to your Admin Panel
            </p>

          </div>

          {/* ================= ERROR ================= */}

          {error && (
            <div className="mb-5 bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* ================= FORM ================= */}

          <form onSubmit={handleLogin}>

            {/* EMAIL */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter admin email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="mb-6">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition"
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

          </form>

          {/* ================= REGISTER ================= */}

          <div className="text-center mt-6">

            <p className="text-gray-600">
              Don't have an admin account?
            </p>

            <Link
              to="/admin/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register here
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

// IMPORTANT
// Default export

export default AdminLogin;