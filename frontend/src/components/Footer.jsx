import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Logo & About */}
        <div>
          <h2 className="text-3xl font-bold text-amber-400">Cartify</h2>
          <p className="mt-4 text-sm leading-6">
            Your one-stop online shopping destination. Discover quality
            products at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-amber-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/shop" className="hover:text-amber-400 transition">
                Shop
              </Link>
            </li>

            <li>
              <Link
                to="/categories"
                className="hover:text-amber-400 transition"
              >
                Categories
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-amber-400 transition">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact
          </h3>

          <p>Email: support@cartify.com</p>
          <p className="mt-2">Phone: +92 300 1234567</p>

          <div className="flex gap-4 mt-5 text-2xl">
            <a href="#" className="hover:text-amber-400 transition">
              🌐
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              📘
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              📷
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              🐦
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Cartify. All Rights Reserved.
      </div>
    </footer>
  );
};
