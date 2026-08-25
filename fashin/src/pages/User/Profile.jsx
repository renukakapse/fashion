import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    Username: "",
    email: "",
    profile: "",
  });

  // ==========================
  // GET PROFILE
  // ==========================
  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/user/profile",
          {
            withCredentials: true,
          }
        );

        console.log(res.data);

        setUser(res.data.user);
      } catch (error) {
        console.log(error);

        alert(
          error.response?.data?.message ||
            "Please Login First"
        );

        navigate("/login");
      }
    };

    getProfile();
  }, [navigate]);

  // ==========================
  // IMAGE PREVIEW
  // ==========================
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setUser({
          ...user,
          profile: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  // ==========================
  // LOGOUT
  // ==========================
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/user/logout",
        {},
        {
          withCredentials: true,
        }
      );

      localStorage.removeItem("currentUser");
      localStorage.removeItem("token");

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex justify-center items-center p-5">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        {/* LEFT */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-10">

          {user.profile ? (
            <img
              src={user.profile}
              alt="Profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-white"
            />
          ) : (
            <img
              src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
              alt="Profile"
              className="w-40 h-40 rounded-full border-4 border-white"
            />
          )}

          <input
            type="file"
            onChange={handleImage}
            className="mt-5"
          />

          <h1 className="text-3xl font-bold mt-6">
            {user.Username}
          </h1>

          <p className="text-gray-300 mt-2">
            Customer
          </p>
        </div>

        {/* RIGHT */}
        <div className="p-10">

          <h1 className="text-4xl font-bold mb-10">
            My Profile
          </h1>

          <div className="bg-gray-100 rounded-xl p-5 mb-5">
            <h3 className="text-gray-500">
              Username
            </h3>

            <p className="text-xl font-semibold">
              {user.Username}
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-5 mb-8">
            <h3 className="text-gray-500">
              Email
            </h3>

            <p className="text-xl font-semibold">
              {user.email}
            </p>
          </div>

          <div className="flex gap-5">

            <button
              className="bg-black text-white w-full py-3 rounded-xl"
            >
              Edit Profile
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white w-full py-3 rounded-xl"
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;