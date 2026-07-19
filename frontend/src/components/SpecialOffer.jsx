import React from "react";

export const SpecialOffer = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-slate-900">
            Special Offer
          </h2>
          <p className="text-gray-600 mt-2">
            Don't miss our biggest sale of the season.
          </p>
        </div>

        {/* Offer Banner */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row items-center">

          {/* Image */}
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
              alt="Summer Sale"
              className="w-full h-80 object-cover"
            />
          </div>

          {/* Text */}
          <div className="md:w-1/2 p-10 text-center md:text-left">
            <span className="text-amber-400 font-semibold uppercase tracking-widest">
              Limited Time Offer
            </span>

            <h1 className="text-4xl font-bold text-white mt-4">
              SUMMER SALE 🔥
            </h1>

            <h3 className="text-2xl font-semibold text-amber-400 mt-3">
              Up to 50% OFF
            </h3>

            <p className="text-gray-300 mt-4 leading-7">
              Grab the best deals before they're gone. Shop your favourite
              products at amazing discounts.
            </p>

            <button className="mt-8 bg-amber-500 text-slate-900 font-semibold px-8 py-3 rounded-lg hover:bg-amber-400 transition duration-300">
              Shop Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};