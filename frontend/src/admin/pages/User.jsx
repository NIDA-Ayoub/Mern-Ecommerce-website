import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

export const User = () => {
  const {
    users,
    loading,
    error,
    getUsers,
    deleteUser,
    updateUser,
  } = useContext(UserContext);

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-xl font-semibold">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500 text-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-slate-900">
          Users
        </h1>

        <span className="bg-slate-900 text-white px-4 py-2 rounded-lg">
          Total Users: {users.length}
        </span>

      </div>

      {users.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No Users Found
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full border rounded-lg overflow-hidden">

            <thead className="bg-slate-900 text-white">

              <tr>
                <th className="p-4 text-left">Username</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-center">Role</th>
                <th className="p-4 text-center">Joined</th>
                <th className="p-4 text-center">Actions</th>
              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4">
                    {user.username}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4 text-center">

                    <select
                      value={user.role}
                      onChange={(e) =>
                        updateUser(user._id, {
                          role: e.target.value,
                        })
                      }
                      className="border rounded px-2 py-1"
                    >
                      <option value="user">
                        User
                      </option>

                      <option value="admin">
                        Admin
                      </option>

                    </select>

                  </td>

                  <td className="p-4 text-center">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-center space-x-2">

                    <Link
                      to={`/admin/users/${user._id}`}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => deleteUser(user._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};