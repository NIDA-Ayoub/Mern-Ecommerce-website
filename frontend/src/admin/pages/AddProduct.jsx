import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../../context/ProductContext";
import { CategoryContext } from "../../context/CategoryContext";
import { useNavigate } from "react-router-dom";

export const AddProduct = () => {
  const { createProduct } = useContext(ProductContext);
  const { categories, getCategories } = useContext(CategoryContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    getCategories();
  }, []);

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
      await createProduct(formData);

      alert("Product Added Successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

      <h1 className="text-3xl font-bold text-slate-900">
        ➕ Add New Product
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Fill the product details below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Product Title */}

        <div>
          <label className="block mb-2 font-semibold">
            Product Name
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter Product Title"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
            required
          />
        </div>

        {/* Category & Price */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-semibold">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
              required
            >
              <option value="">
                Select Category
              </option>

              {categories.map((cat) => (
                <option
                  key={cat._id}
                  value={cat._id}
                >
                  {cat.title}
                </option>
              ))}

            </select>

          </div>

          <div>

            <label className="block mb-2 font-semibold">
              Price
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="1000"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
              required
            />

          </div>

        </div>

        {/* Stock & Image */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-semibold">
              Stock
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="50"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
              required
            />

          </div>

          <div>

            <label className="block mb-2 font-semibold">
              Product Image
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            />

            {formData.image && (
              <img
                src={URL.createObjectURL(formData.image)}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-lg mt-4 border"
              />
            )}

          </div>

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
            placeholder="Enter Product Description..."
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
            required
          />

        </div>

        {/* Button */}

        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-amber-500 hover:text-black transition text-white py-3 rounded-lg font-semibold"
        >
          Add Product
        </button>

      </form>

    </div>
  );
};