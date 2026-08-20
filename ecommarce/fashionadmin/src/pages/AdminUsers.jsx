import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminUsers() {
  const API =
    "http://localhost:5000/api/user";

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedUser, setSelectedUser] =
    useState(null);

  const [deleteLoading, setDeleteLoading] =
    useState(false);


  // ==========================================
  // GET ALL USERS
  // ==========================================

  const getUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API}/getall`
      );

      console.log(
        "USERS RESPONSE:",
        response.data
      );

      if (
        response.data?.success &&
        Array.isArray(response.data.users)
      ) {
        setUsers(response.data.users);
      } else if (
        Array.isArray(response.data)
      ) {
        setUsers(response.data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error(
        "GET USERS ERROR:",
        error.response?.data ||
          error.message
      );

      setError(
        error.response?.data?.message ||
          "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };


  // ==========================================
  // DELETE USER
  // ==========================================

  const handleDelete = async (userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeleteLoading(true);

      await axios.delete(
        `${API}/deleteuser/${userId}`
      );

      // Remove from UI immediately
      setUsers((previousUsers) =>
        previousUsers.filter(
          (user) => user._id !== userId
        )
      );

      // Close details modal
      setSelectedUser(null);

      alert(
        "User deleted successfully"
      );
    } catch (error) {
      console.error(
        "DELETE USER ERROR:",
        error.response?.data ||
          error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete user"
      );
    } finally {
      setDeleteLoading(false);
    }
  };


  // ==========================================
  // LOAD USERS
  // ==========================================

  useEffect(() => {
    getUsers();
  }, []);


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="p-10 text-center">
        <div className="text-xl font-semibold">
          Loading users...
        </div>
      </div>
    );
  }


  return (
    <div className="p-6">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">

        <div>
          <h1 className="text-3xl font-bold">
            Users
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all registered customers
          </p>
        </div>

        <button
          onClick={getUsers}
          className="px-5 py-2.5 bg-black text-white rounded-lg hover:bg-gray-800"
        >
          Refresh
        </button>

      </div>


      {/* ======================================
          ERROR
      ====================================== */}

      {error && (
        <div className="mb-5 bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}


      {/* ======================================
          STATS
      ====================================== */}

      <div className="mb-6">

        <div className="bg-white border rounded-xl p-5 shadow-sm w-fit">

          <p className="text-gray-500 text-sm">
            Total Users
          </p>

          <p className="text-3xl font-bold mt-1">
            {users.length}
          </p>

        </div>

      </div>


      {/* ======================================
          TABLE
      ====================================== */}

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50 border-b">

              <tr>

                <th className="p-4 text-left">
                  #
                </th>

                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Phone
                </th>

                <th className="p-4 text-left">
                  Gender
                </th>

                <th className="p-4 text-left">
                  Registered
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {users.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="p-12 text-center text-gray-500"
                  >
                    No users registered yet.
                  </td>

                </tr>

              ) : (

                users.map(
                  (user, index) => (

                    <tr
                      key={user._id}
                      className="border-b hover:bg-gray-50"
                    >

                      {/* NUMBER */}

                      <td className="p-4">
                        {index + 1}
                      </td>


                      {/* NAME */}

                      <td className="p-4">

                        <div className="font-semibold">
                          {user.Username ||
                            user.username ||
                            user.name ||
                            "-"}
                        </div>

                      </td>


                      {/* EMAIL */}

                      <td className="p-4">
                        {user.email || "-"}
                      </td>


                      {/* PHONE */}

                      <td className="p-4">
                        {user.phone || "-"}
                      </td>


                      {/* GENDER */}

                      <td className="p-4">
                        {user.gender || "-"}
                      </td>


                      {/* DATE */}

                      <td className="p-4">

                        {user.createdAt
                          ? new Date(
                              user.createdAt
                            ).toLocaleDateString(
                              "en-IN"
                            )
                          : "-"}

                      </td>


                      {/* ACTIONS */}

                      <td className="p-4">

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              setSelectedUser(
                                user
                              )
                            }
                            className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            View
                          </button>


                          <button
                            onClick={() =>
                              handleDelete(
                                user._id
                              )
                            }
                            disabled={
                              deleteLoading
                            }
                            className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ======================================
          USER DETAILS MODAL
      ====================================== */}

      {selectedUser && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between p-6 border-b">

              <div>
                <h2 className="text-2xl font-bold">
                  User Details
                </h2>

                <p className="text-gray-500 text-sm">
                  Customer information
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedUser(null)
                }
                className="text-2xl text-gray-500 hover:text-black"
              >
                ×
              </button>

            </div>


            {/* USER INFORMATION */}

            <div className="p-6 space-y-5">

              {/* NAME */}

              <div>
                <p className="text-sm text-gray-500">
                  Name
                </p>

                <p className="font-semibold text-lg">
                  {selectedUser.Username ||
                    selectedUser.username ||
                    selectedUser.name ||
                    "-"}
                </p>
              </div>


              {/* EMAIL */}

              <div>
                <p className="text-sm text-gray-500">
                  Email
                </p>

                <p className="font-semibold">
                  {selectedUser.email ||
                    "-"}
                </p>
              </div>


              {/* PHONE */}

              <div>
                <p className="text-sm text-gray-500">
                  Phone
                </p>

                <p className="font-semibold">
                  {selectedUser.phone ||
                    "-"}
                </p>
              </div>


              {/* GENDER */}

              <div>
                <p className="text-sm text-gray-500">
                  Gender
                </p>

                <p className="font-semibold">
                  {selectedUser.gender ||
                    "-"}
                </p>
              </div>


              {/* ADDRESS */}

              <div>
                <p className="text-sm text-gray-500">
                  Address
                </p>

                <p className="font-semibold">
                  {selectedUser.address ||
                    "-"}
                </p>
              </div>


              {/* CITY */}

              <div>
                <p className="text-sm text-gray-500">
                  City
                </p>

                <p className="font-semibold">
                  {selectedUser.city ||
                    "-"}
                </p>
              </div>


              {/* STATE */}

              <div>
                <p className="text-sm text-gray-500">
                  State
                </p>

                <p className="font-semibold">
                  {selectedUser.state ||
                    "-"}
                </p>
              </div>


              {/* PINCODE */}

              <div>
                <p className="text-sm text-gray-500">
                  Pincode
                </p>

                <p className="font-semibold">
                  {selectedUser.pincode ||
                    "-"}
                </p>
              </div>


              {/* USER ID */}

              <div>
                <p className="text-sm text-gray-500">
                  User ID
                </p>

                <p className="font-mono text-xs break-all">
                  {selectedUser._id ||
                    "-"}
                </p>
              </div>


              {/* CREATED DATE */}

              <div>
                <p className="text-sm text-gray-500">
                  Registered Date
                </p>

                <p className="font-semibold">
                  {selectedUser.createdAt
                    ? new Date(
                        selectedUser.createdAt
                      ).toLocaleString(
                        "en-IN"
                      )
                    : "-"}
                </p>
              </div>

            </div>


            {/* MODAL FOOTER */}

            <div className="p-6 border-t flex justify-end gap-3">

              <button
                onClick={() =>
                  setSelectedUser(null)
                }
                className="px-5 py-2.5 border rounded-lg hover:bg-gray-50"
              >
                Close
              </button>

              <button
                onClick={() =>
                  handleDelete(
                    selectedUser._id
                  )
                }
                disabled={deleteLoading}
                className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {deleteLoading
                  ? "Deleting..."
                  : "Delete User"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminUsers;