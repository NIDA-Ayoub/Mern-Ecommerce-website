import React, { useContext, useEffect } from 'react'
import { ProductContext } from '../../context/ProductContext'
import { Link } from 'react-router-dom';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch
} from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

export const Products = () => {
  const navigate = useNavigate();
  const {
    products,
    getProducts,
    deleteProduct,
    loading,
    error
  } = useContext(ProductContext);

  useEffect(() => {

    getProducts();

  }, [])
  console.log(products);
  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* Heading */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            📦 Products Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all products in your store.
          </p>
        </div>

        <Link
          to="/admin/add-product"
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-3 rounded-lg font-semibold"
        >
          <FaPlus />
          Add Product
        </Link>

      </div>

      {/* Search */}

      <div className="relative mb-8">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search products..."
          className="w-full border rounded-lg pl-12 pr-4 py-3 focus:ring-2 focus:ring-amber-400 outline-none"
        />

      </div>

      {/* Products */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        {products.map((product) => (

          <div
            key={product._id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >

            <img
              src={product.image}
              alt={product.title}
              className="w-full h-60 object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-bold">
                {product.title}
              </h2>

              <p className="text-gray-500 mt-1">
                {product.category?.title}
              </p>

              <p className="text-amber-600 text-xl font-bold mt-3">
                ${product.price}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Stock: {product.stock}
              </p>

              <div className="flex gap-3 mt-6">

                <button
                  onClick={() =>
                    navigate(`/admin/edit-product/${product._id}`)
                  }
                  className="flex-1 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(product._id)}
                  className="flex-1 flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
