import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { CategoryContext } from "../../context/CategoryContext";

export const AdminCategories = () => {
  const {
    categories,
    getCategories,
    deleteCategory,
  } = useContext(CategoryContext);

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Product Categories
        </h1>

        <Link
          to="/admin/categories/add"
          className="bg-slate-900 hover:bg-amber-500 hover:text-black transition text-white px-5 py-2 rounded-lg"
        >
          + Add Category
        </Link>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full border border-gray-200">

          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>

            {categories.length > 0 ? (
              categories.map((category) => (
                <tr
                  key={category._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  </td>

                  <td className="p-3 font-semibold">
                    {category.title}
                  </td>

                  <td className="p-3 text-gray-600">
                    {category.description}
                  </td>

                  <td className="p-3 text-center space-x-2">

                    <Link
                      to={`/admin/categories/edit/${category._id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteCategory(category._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-8 text-gray-500"
                >
                  No Categories Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};