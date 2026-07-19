import React from "react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export const Navbar = () => {
  const { user } = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-50 bg-slate-900 shadow-lg">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-amber-400"
        >
          Cartify
        </Link>

        {/* Search */}
        <div className="hidden lg:block">
          <input
            type="text"
            placeholder="Search products..."
            className="w-80 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-white placeholder-gray-400 outline-none focus:border-amber-400"
          />
        </div>

        {/* Menu */}
        <div className="flex items-center gap-6 text-gray-200 font-medium">

          <Link to="/" className="hover:text-amber-400 transition">
            Home
          </Link>

          <Link to="/shop" className="hover:text-amber-400 transition">
            Shop
          </Link>

          <Link to="/categories" className="hover:text-amber-400 transition">
            Categories
          </Link>

          <Link to="/wishlist" className="text-xl hover:scale-110 transition">
            ❤️
          </Link>

          <Link
            to="/cart"
            className="relative text-xl hover:text-amber-400 transition"
          >
            🛒
            <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              2
            </span>
          </Link>

          {user?.role === "admin" && (
            <Link to="/admin/dashboard"
              className="bg-amber-500 text-slate-900 px-4 py-2 rounded-full font-semibold hover:bg-amber-400 transition"
            >
              Dashboard
            </Link>
          )}

          <Link
            to="/profile"
            className="bg-amber-500 text-slate-900 px-4 py-2 rounded-full font-semibold hover:bg-amber-400 transition"
          >
            Profile
          </Link>

        </div>
      </nav>
    </header>
  );
};