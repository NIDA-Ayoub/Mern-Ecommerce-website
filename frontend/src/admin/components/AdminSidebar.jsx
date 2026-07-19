import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {
  MdDashboard,
  MdInventory,
  MdAddBox,
  MdCategory,
  MdShoppingCart,
  MdPeople,
  MdStore,
  MdLogout,
} from "react-icons/md";
import { AuthContext } from "../../context/AuthContext";

export const AdminSidebar = () => {
  const { logout } = useContext(AuthContext);

  return (
    <aside className="fixed left-0 top-0 w-72 h-screen bg-slate-900 text-white flex flex-col shadow-xl z-50">

      {/* Logo */}
      <div>
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold text-amber-400">
            🛒 Shop Admin
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Admin Dashboard
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4">
          <ul className="space-y-2">

            <li>
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdDashboard size={22} />
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/admin/products"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdInventory size={22} />
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/admin/add-product"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdAddBox size={22} />
                Add Product
              </Link>
            </li>

            <li>
              <Link
                to="/admin/categories"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdCategory size={22} />
                Categories
              </Link>
            </li>

            <li>
              <Link
                to="/admin/orders"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdShoppingCart size={22} />
                Orders
              </Link>
            </li>

            <li>
              <Link
                to="/admin/users"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                <MdPeople size={22} />
                Users
              </Link>
            </li>

          </ul>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-700">

        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-black transition-all duration-300"
        >
          <MdStore size={22} />
          Go to Store
        </Link>

        <button
          onClick={logout}
          className="w-full mt-3 flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 transition-all duration-300"
        >
          <MdLogout size={22} />
          Logout
        </button>

      </div>

    </aside>
  );
};