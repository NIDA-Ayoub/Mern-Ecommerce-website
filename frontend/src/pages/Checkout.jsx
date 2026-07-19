import React, { useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";

export const Checkout = () => {
  const navigate = useNavigate();

  const { cart, clearCart } = useContext(CartContext);
  const { createOrder } = useContext(OrderContext);

  const [form, setForm] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
    paymentMethod: "Cash on Delivery",
  });

  const totalPrice = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }, [cart]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      await createOrder({
        products: cart.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
        totalPrice,
        shippingAddress: {
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
      });

      await clearCart();

      alert("Order placed successfully.");

      navigate("/orders");
    } catch (error) {
      console.log(error);
      alert("Failed to place order.");
    }
  };

  return (
    <section className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white p-8 rounded-xl shadow"
          >

            <h2 className="text-2xl font-bold mb-6">
              Shipping Address
            </h2>

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mb-4"
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mb-4"
              required
            />

            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={form.postalCode}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mb-4"
              required
            />

            <input
              type="text"
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mb-6"
              required
            />

            <h2 className="text-2xl font-bold mb-4">
              Payment Method
            </h2>

            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option>Cash on Delivery</option>
              <option>Card</option>
              <option>JazzCash</option>
              <option>EasyPaisa</option>
            </select>

          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            {cart.map((item) => (
              <div
                key={item._id}
                className="flex justify-between mb-3"
              >
                <span>
                  {item.product.title} × {item.quantity}
                </span>

                <span>
                  $
                  {(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>

              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
            >
              Place Order
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};