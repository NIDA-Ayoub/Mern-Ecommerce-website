import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { CategoryContext } from "../context/CategoryContext";

export const Category = () => {
  const { categories, getCategories, loading } =
    useContext(CategoryContext);

  useEffect(() => {
    getCategories();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading Categories...
      </div>
    );
  }

  return (
    <section className="bg-gray-100 py-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Shop by Category
          </h2>

          <p className="text-gray-600 mt-3">
            Discover products you'll love.
          </p>
        </div>

        {/* Empty State */}

        {categories.length === 0 ? (
          <div className="text-center text-gray-500">
            No Categories Found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {categories.map((category) => (

              <Link
                key={category._id}
                to={`/category/${category._id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group"
              >

                <div className="overflow-hidden">

                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                  />

                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-semibold text-gray-800">
                    {category.title}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    {category.description}
                  </p>

                  <button className="mt-6 w-full bg-amber-500 text-black font-semibold py-3 rounded-lg hover:bg-amber-400 transition">
                    Explore
                  </button>

                </div>

              </Link>

            ))}

          </div>
        )}

      </div>

    </section>
  );
};