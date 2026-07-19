import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Login } from "./Login";
import { Register } from "./Register";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { useEffect } from "react";
import { OrderContext } from "../context/OrderContext";

export const Profile = () => {
  const [isLogin, setIsLogin] = useState(true);

  const { user, logout } = useContext(AuthContext);
  const { cart, getCart } = useContext(CartContext);
  const { orders, getOrders } = useContext(OrderContext);
  const {
    wishlist,
    getWishlist,
  } = useContext(WishlistContext);

  useEffect(() => {
    if (user) {
      getCart();
      getWishlist();
    }
  }, [user]);

  useEffect(() => {

    if (user) {

      getOrders();

    }

  }, [user]);



  // Agar user login hai to Profile dikhao
  if (user) {
    return (
      <section className="min-h-screen bg-gray-100 py-12 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

          {/* Profile Header */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-amber-500 text-white flex items-center justify-center text-4xl font-bold mx-auto">
              {user.username?.charAt(0).toUpperCase()}
            </div>

            <h1 className="text-3xl font-bold mt-4">
              {user.username}
            </h1>

            <p className="text-gray-500">{user.email}</p>
            <span className="inline-block mt-3 px-4 py-1 rounded-full bg-gray-200">
              {user.role}
            </span>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">

            <Link
              to="/cart"
              className="bg-slate-900 text-white rounded-xl p-6 text-center hover:bg-amber-500 hover:text-black transition"
            >
              🛒
              <h2 className="font-semibold mt-2">
                My Cart ({cart.length})
              </h2>
            </Link>

            <Link
              to="/wishlist"
              className="bg-slate-900 text-white rounded-xl p-6 text-center hover:bg-amber-500 hover:text-black transition"
            >
              ❤️
              <h2 className="font-semibold mt-2">
                Wishlist ({wishlist.length})
              </h2>
            </Link>

            <Link
              to="/orders"
              className="bg-slate-900 text-white rounded-xl p-6 text-center hover:bg-amber-500 hover:text-black transition"
            >
              📦
              <h2 className="font-semibold mt-2">
                Orders ({orders.length})
              </h2>
            </Link>

          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="w-full mt-10 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>
      </section>
    );
  }

  // Login/Register Forms
  return (
    <>
      {isLogin ? (
        <Login onSwitch={() => setIsLogin(false)} />
      ) : (
        <Register onSwitch={() => setIsLogin(true)} />
      )}
    </>
  );
};