import React, { useEffect, useState } from "react";

const banners = [
  {
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600",
    title: "Discover the Latest Collection",
    subtitle: "Shop premium products at amazing prices.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
    title: "Fashion That Fits Your Style",
    subtitle: "New arrivals are waiting for you.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
    title: "Big Summer Sale",
    subtitle: "Up to 50% OFF on selected products.",
  },
];

export const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="relative h-[85vh] overflow-hidden">
      <img
        src={banners[current].image}
        alt="Banner"
        className="w-full h-full object-cover duration-700"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-8 text-white">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            {banners[current].title}
          </h1>

          <p className="mt-5 text-lg max-w-xl text-gray-200">
            {banners[current].subtitle}
          </p>

          <button className="mt-8 bg-amber-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-amber-400 transition duration-300">
            Shop Now
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-amber-400" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};