import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CategoryContext } from "../../context/CategoryContext";

export const EditCategory = () => {
  const {
    getCategory,
    updateCategory,
  } = useContext(CategoryContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    const fetchCategory = async () => {
      const category = await getCategory(id);

      if (category) {
        setFormData({
          title: category.title,
          description: category.description,
          image: null,
        });

        setPreview(category.image);
      }
    };

    fetchCategory();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];

      setFormData((prev) => ({
        ...prev,
        image: file,
      }));

      if (file) {
        setPreview(URL.createObjectURL(file));
      }

    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", formData.title);
    data.append("description", formData.description);

    if (formData.image) {
      data.append("image", formData.image);
    }

    await updateCategory(id, data);

    alert("Category Updated Successfully");

    navigate("/admin/categories");
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

      <h1 className="text-3xl font-bold mb-2">
        Edit Category
      </h1>

      <p className="text-gray-500 mb-8">
        Update category information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Title */}

        <div>

          <label className="block mb-2 font-semibold">
            Category Name
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
          />

        </div>

        {/* Description */}

        <div>

          <label className="block mb-2 font-semibold">
            Description
          </label>

          <textarea
            rows="5"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
          />

        </div>

        {/* Image */}

        <div>

          <label className="block mb-2 font-semibold">
            Category Image
          </label>

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 w-48 h-48 object-cover rounded-lg border"
            />
          )}

        </div>

        <button
          type="submit"
          className="bg-slate-900 hover:bg-amber-500 hover:text-black text-white px-8 py-3 rounded-lg transition"
        >
          Update Category
        </button>

      </form>

    </div>
  );
}
