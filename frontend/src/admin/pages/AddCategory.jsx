import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CategoryContext } from "../../context/CategoryContext";

export const AddCategory = () => {
  const { createCategory } = useContext(CategoryContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createCategory(formData);

      alert("Category Added Successfully!");

      navigate("/admin/categories");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 p-8">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Add New Category
          </h1>

          <p className="text-gray-500 mt-2">
            Create a new category by providing its title, description and image.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* Category Title */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Category Title <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter category title"
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Description <span className="text-red-500">*</span>
            </label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write category description..."
              className="w-full rounded-xl border border-gray-300 p-3 outline-none resize-none focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Category Image <span className="text-red-500">*</span>
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 cursor-pointer
              file:mr-4
              file:rounded-lg
              file:border-0
              file:bg-slate-900
              file:px-5
              file:py-2
              file:text-white
              hover:file:bg-amber-500
              hover:file:text-black"
              required
            />

            {formData.image && (
              <div className="mt-6 flex justify-center">
                <img
                  src={URL.createObjectURL(formData.image)}
                  alt="Preview"
                  className="w-52 h-52 rounded-xl object-cover border-2 border-gray-200 shadow-md"
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={() => navigate("/admin/categories")}
              className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-slate-900 text-white font-semibold shadow-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
            >
              Add Category
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};