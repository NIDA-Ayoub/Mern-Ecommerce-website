import React, { useContext, useState, useEffect } from "react";
import { ProductContext } from "../../context/ProductContext";
import { CategoryContext } from "../../context/CategoryContext";
import { useNavigate, useParams } from "react-router-dom";

export const EditProduct = () => {

  const { getProduct, updateProduct } = useContext(ProductContext);
  const { categories, getCategories } = useContext(CategoryContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: null,
    imagePreview: "",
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

    const data = new FormData();

    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("description", formData.description);

    if (formData.image) {
      data.append("image", formData.image);
    }

    await updateProduct(id, data);

    alert("Product Updated Successfully");

    navigate("/admin/products");
  };

  useEffect(() => {
    getCategories();

    const fetchProduct = async () => {
      const product = await getProduct(id);

      if (product) {
        setFormData({
          title: product.title,
          category: product.category?.title?._id || product.category?.title,
          price: product.price,
          stock: product.stock,
          description: product.description,
          image: null,
          imagePreview: product.image,
        });
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">

      <h1 className="text-3xl font-bold text-slate-900">
        ✏️ Edit Product
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Update product details below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Product Name */}
        <div>
          <label className="block mb-2 font-semibold">
            Product Name
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter product title"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-amber-400 outline-none"
          />
        </div>

        {/* Category + Price */}
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-semibold">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Category</option>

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
              placeholder="100"
              className="w-full border rounded-lg p-3"
            />
          </div>

        </div>

        {/* Stock + Image */}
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
              className="w-full border rounded-lg p-3"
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
            />
            {(formData.image || formData.imagePreview) && (
              <img
                src={
                  formData.image
                    ? URL.createObjectURL(formData.image)
                    : formData.imagePreview
                }
                alt="Preview"
                className="w-40 h-40 rounded-lg object-cover mt-3 border"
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
            placeholder="Enter product description..."
            className="w-full border rounded-lg p-3"
          />

        </div>

        {/* Button */}

        <button
          type="submit"
          className="bg-slate-900 hover:bg-amber-500 hover:text-black transition text-white px-8 py-3 rounded-lg font-semibold"
        >
          Update product
        </button>

      </form>

    </div>
  );
};

