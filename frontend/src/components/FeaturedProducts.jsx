import React from "react";
import { ProductCard } from "./ProductCard";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext.jsx";
import { useEffect } from "react";
export const FeaturedProducts = () => {

  const { getProducts, products, loading } = useContext(ProductContext);

  useEffect(() => {
    getProducts();
  }, [])


  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Featured Products
          </h2>
          <p className="text-gray-600 mt-2">
            Explore our most popular products.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {loading ? (
            <p>Loading...</p>
          ) : (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}

        </div>
      </div>
    </section>
  );
};