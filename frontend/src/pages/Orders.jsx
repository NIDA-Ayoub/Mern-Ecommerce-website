import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

export const Orders = () => {
  const { orders, loading, getOrders } = useContext(OrderContext);

  useEffect(() => {
    getOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-semibold">Loading Orders...</h2>
      </div>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">
            📦 My Orders
          </h1>

          <p className="text-gray-600 mt-2">
            Track all your placed orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <h2 className="text-2xl font-semibold">
              No Orders Found
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl shadow-md p-6"
              >

                {/* Header */}

                <div className="flex flex-col md:flex-row justify-between md:items-center mb-5">

                  <div>
                    <h2 className="text-xl font-bold">
                      Order #{order._id.slice(-6)}
                    </h2>

                    <p className="text-gray-500 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <span
                    className={`mt-3 md:mt-0 px-4 py-2 rounded-full text-sm font-semibold
                      ${
                        order.orderStatus === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.orderStatus === "Processing"
                          ? "bg-blue-100 text-blue-700"
                          : order.orderStatus === "Shipped"
                          ? "bg-purple-100 text-purple-700"
                          : order.orderStatus === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {order.orderStatus}
                  </span>

                </div>

                {/* Products */}

                <div className="space-y-4">

                  {order.products.map((item) => (

                    <div
                      key={item._id}
                      className="flex items-center gap-5 border-b pb-4"
                    >

                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-20 h-20 rounded-lg object-cover"
                      />

                      <div className="flex-1">

                        <h3 className="font-semibold text-lg">
                          {item.product.title}
                        </h3>

                        <p className="text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                      </div>

                      <div className="font-bold text-lg">
                        $
                        {item.product.price * item.quantity}
                      </div>

                    </div>

                  ))}

                </div>

                {/* Footer */}

                <div className="mt-6 flex flex-col md:flex-row justify-between md:items-center">

                  <div>

                    <p>
                      <span className="font-semibold">
                        Payment:
                      </span>{" "}
                      {order.paymentMethod}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Shipping:
                      </span>{" "}
                      {order.shippingAddress.address},{" "}
                      {order.shippingAddress.city}
                    </p>

                  </div>

                  <div className="mt-4 md:mt-0 text-right">

                    <p className="text-2xl font-bold">
                      ${order.totalPrice}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}
      </div>
    </section>
  );
};