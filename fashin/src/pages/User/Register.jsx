import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    Username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/createuser",
        formData,
        {
          withCredentials: true,
        }
      );

      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-5">

      <div className="grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-6xl">

        {/* LEFT */}

        <div className="hidden lg:flex flex-col justify-center items-center bg-black text-white p-12 relative">

          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black"></div>

          <div className="relative z-10 text-center">

            <h1 className="text-5xl font-extrabold mb-5">
              ThreeMode
            </h1>

            <p className="text-gray-300 leading-8">
              Join India's Premium Fashion Store.
              <br />
              Discover Luxury Collections for
              <br />
              Men, Women & Kids.
            </p>

            <img
              src="/bannerfash.png"
              alt="Fashion"
              className="mt-10 rounded-3xl shadow-2xl h-80 object-cover"
            />

          </div>

        </div>

        {/* RIGHT */}

        <div className="p-8 md:p-12">

          <h2 className="text-4xl font-bold text-gray-900">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Register and start shopping today.
          </p>

          <form
            onSubmit={handleRegister}
            className="space-y-6"
          >

            {/* Username */}

            <div>

              <label className="font-semibold text-gray-700">
                Username
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4">

                <User size={20} className="text-gray-400" />

                <input
                  type="text"
                  name="Username"
                  value={formData.Username}
                  onChange={handleChange}
                  placeholder="Enter Username"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>

            </div>

            {/* Email */}

            <div>

              <label className="font-semibold text-gray-700">
                Email
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4">

                <Mail size={20} className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="font-semibold text-gray-700">
                Password
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4">

                <Lock size={20} className="text-gray-400" />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>

            </div>

            <button
              disabled={loading}
              className="w-full bg-black hover:bg-gray-800 transition text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
            >

              {loading ? "Creating..." : "Create Account"}

              {!loading && <ArrowRight size={20} />}

            </button>

          </form>

          <div className="mt-8 text-center">

            <span className="text-gray-500">
              Already have an account?
            </span>

            <Link
              to="/login"
              className="ml-2 text-black font-bold hover:underline"
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;