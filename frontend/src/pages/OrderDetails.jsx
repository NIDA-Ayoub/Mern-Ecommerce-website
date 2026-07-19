import React, { useContext, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

export const OrderDetails = () => {
  const { id } = useParams();

  const {
    order,
    loading,
    getOrderById,
  } = useContext(OrderContext);

  useEffect(() => {
    getOrderById(id);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-semibold">
          Loading Order...
        </h2>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-semibold">
          Order not found.
        </h2>
      </div>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-12">

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Order Details
            </h1>

            <p className="text-gray-500 mt-2">
              Order #{order._id.slice(-6)}
            </p>

          </div>

          <Link
            to="/orders"
            className="bg-slate-900 text-white px-5 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
          >
            Back
          </Link>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left */}

          <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">
              Ordered Products
            </h2>

            <div className="space-y-6">

              {order.products.map((item) => (

                <div
                  key={item._id}
                  className="flex gap-5 border-b pb-5"
                >

                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-28 h-28 rounded-lg object-cover"
                  />

                  <div className="flex-1">

                    <h3 className="text-xl font-semibold">
                      {item.product.title}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {item.product.description}
                    </p>

                    <p className="mt-3">
                      Quantity:
                      <span className="font-semibold ml-2">
                        {item.quantity}
                      </span>
                    </p>

                    <p className="text-xl font-bold mt-3">
                      $
                      {item.product.price}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Right */}

          <div className="space-y-6">

            {/* Status */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Order Status
              </h2>

              <span
                className={`px-4 py-2 rounded-full font-semibold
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

            {/* Shipping */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Shipping Address
              </h2>

              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}</p>
              <p>{order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>

            </div>

            {/* Payment */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Payment
              </h2>

              <p>{order.paymentMethod}</p>

            </div>

            {/* Summary */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mb-3">
                <span>Items</span>
                <span>{order.products.length}</span>
              </div>

              <div className="flex justify-between mb-3">
                <span>Total</span>
                <span className="font-bold text-xl">
                  ${order.totalPrice}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Ordered On</span>
                <span>
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};