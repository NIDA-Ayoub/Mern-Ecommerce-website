import React, { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export const Cart = () => {
  const {
    cart,
    getCart,
    updateQuantity,
    removeFromCart,
  } = useContext(CartContext);

  useEffect(() => {
    getCart();
  }, []);

  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <section className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
            🛒 Shopping Cart
          </h1>

          <p className="text-gray-600 mt-2">
            Review your selected products before checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-10 text-center">
            <h2 className="text-2xl font-bold">
              Your cart is empty 🛒
            </h2>

            <p className="text-gray-500 mt-3">
              Add some products to your cart.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6"
                >
                  {/* Image */}
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full md:w-40 h-40 object-cover rounded-lg"
                  />

                  {/* Product Info */}
                  <div className="flex-1">

                    <h2 className="text-2xl font-bold">
                      {item.product.title}
                    </h2>

                    <p className="text-amber-600 font-medium mt-1">
                      {item.product.category?.title}
                    </p>

                    <p className="text-gray-500 mt-2">
                      {item.product.description}
                    </p>

                    <p className="text-2xl font-bold mt-4">
                      ${item.product.price}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mt-5">

                      <button
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(
                              item._id,
                              item.quantity - 1
                            );
                          }
                        }}
                        className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300"
                      >
                        -
                      </button>

                      <span className="text-xl font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity + 1
                          )
                        }
                        className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300"
                      >
                        +
                      </button>

                    </div>

                    {/* Item Subtotal */}
                    <p className="mt-5 text-lg font-semibold">
                      Subtotal:
                      <span className="text-green-600 ml-2">
                        $
                        {(
                          item.product.price * item.quantity
                        ).toFixed(2)}
                      </span>
                    </p>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
                    >
                      🗑 Remove
                    </button>

                  </div>
                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-3">
                <span>Items</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between mb-3">
                <span>Shipping</span>
                <span className="text-green-600">
                  FREE
                </span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="block text-center w-full mt-6 bg-slate-900 text-white py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
              >
                Checkout
              </Link>

              <Link
                to="/shop"
                className="block text-center w-full mt-3 border border-slate-900 text-slate-900 py-3 rounded-lg hover:bg-slate-900 hover:text-white transition"
              >
                Continue Shopping
              </Link>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};