import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          email: formData.email,
          password: formData.password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("LOGIN RESPONSE:", res.data);

      // =================================================
      // GET USER
      // =================================================

      const user = res.data?.user;

      if (!user) {
        console.error(
          "User not found in login response"
        );

        alert("Login successful but user data not found");
        return;
      }

      console.log("LOGGED USER:", user);

      // =================================================
      // GET USER ID
      // =================================================

      const userId =
        user?._id ||
        user?.id ||
        user?.userId ||
        user?.user_id;

      console.log("USER ID:", userId);

      if (!userId) {
        console.error(
          "USER ID NOT FOUND IN LOGIN RESPONSE"
        );

        alert(
          "Login successful but User ID not found"
        );

        return;
      }

      // =================================================
      // SAVE USER
      // =================================================

      localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
      );

      // =================================================
      // SAVE USER ID
      // =================================================

      localStorage.setItem(
        "userId",
        String(userId)
      );

      // Also keep these if needed
      localStorage.setItem(
        "user_id",
        String(userId)
      );

      localStorage.setItem(
        "userid",
        String(userId)
      );

      // =================================================
      // SAVE TOKEN
      // =================================================

      if (res.data?.token) {
        localStorage.setItem(
          "token",
          res.data.token
        );
      }

      console.log(
        "LOCAL STORAGE USER ID:",
        localStorage.getItem("userId")
      );

      // =================================================
      // SUCCESS
      // =================================================

      alert(
        res.data?.message ||
          "Login Successful!"
      );

      // Go to Hero
      navigate("/", {
        replace: true,
      });

    } catch (error) {
      console.error(
        "LOGIN ERROR:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-5">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

        {/* TITLE */}

        <h1 className="text-4xl font-bold text-center text-gray-900 mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to your account
        </p>

        {/* FORM */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <div className="mb-5">

            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-black
              "
            />

          </div>

          {/* PASSWORD */}

          <div className="mb-6">

            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-black
              "
            />

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-black
              text-white
              py-3
              rounded-xl
              font-semibold
              hover:bg-gray-800
              transition
              disabled:bg-gray-500
            "
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

        {/* REGISTER */}

        <p className="text-center text-gray-600 mt-6">

          Don't have an account?{" "}

          <button
            type="button"
            onClick={() =>
              navigate("/register")
            }
            className="
              text-black
              font-bold
              hover:underline
            "
          >
            Register
          </button>

        </p>

      </div>

    </div>
  );
}

export default Login;