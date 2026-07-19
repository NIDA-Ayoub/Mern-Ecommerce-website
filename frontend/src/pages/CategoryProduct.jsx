import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import { ProductCard } from "../components/ProductCard";

export const CategoryProduct = () => {
  const { id } = useParams();

  const {
    products,
    loading,
    getProductsByCategory,
  } = useContext(ProductContext);

  useEffect(() => {
    getProductsByCategory(id);
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Loading Products...
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-gray-800">
          No Products Found
        </h1>

        <p className="text-gray-500 mt-3">
          There are no products in this category.
        </p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <div className="mb-10 text-center">

        <h1 className="text-4xl font-bold text-slate-900">
          {products[0]?.category?.title}
        </h1>

        <p className="text-gray-600 mt-3">
          Browse all products from this category.
        </p>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
};