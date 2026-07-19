import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { OrderContext } from "../../context/OrderContext";

export const AdminOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    order,
    loading,
    getOrderById,
    updateOrder,
    deleteOrder,
  } = useContext(OrderContext);

  const [status, setStatus] = useState("");

  useEffect(() => {
    getOrderById(id);
  }, [id]);

  useEffect(() => {
    if (order) {
      setStatus(order.orderStatus);
    }
  }, [order]);

  const handleUpdate = async () => {
    await updateOrder(id, {
      orderStatus: status,
    });

    alert("Order status updated successfully");
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    await deleteOrder(id);

    navigate("/admin/orders");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">Order Not Found</h1>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-10 px-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Order Details
        </h1>

        <Link
          to="/admin/orders"
          className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-amber-500 hover:text-black transition"
        >
          Back
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT */}

        <div className="lg:col-span-2 bg-white shadow rounded-xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Ordered Products
          </h2>

          <div className="space-y-5">

            {order.products.map((item) => (

              <div
                key={item._id}
                className="flex gap-5 border-b pb-5"
              >

                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-24 h-24 rounded-lg object-cover"
                />

                <div className="flex-1">

                  <h3 className="font-bold text-lg">
                    {item.product.title}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {item.product.description}
                  </p>

                  <p className="mt-3">
                    Quantity :
                    <span className="font-semibold ml-2">
                      {item.quantity}
                    </span>
                  </p>

                </div>

                <div className="font-bold text-xl">
                  ${item.product.price}
                </div>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT */}

        <div className="space-y-6">

          {/* Customer */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="font-bold text-xl mb-4">
              Customer
            </h2>

            <p>
              <strong>Name:</strong>{" "}
              {order.user?.username}
            </p>

            <p className="mt-2">
              <strong>Email:</strong>{" "}
              {order.user?.email}
            </p>

          </div>

          {/* Shipping */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="font-bold text-xl mb-4">
              Shipping Address
            </h2>

            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}</p>
            <p>{order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>

          </div>

          {/* Payment */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="font-bold text-xl mb-4">
              Payment Method
            </h2>

            <p>{order.paymentMethod}</p>

          </div>

          {/* Status */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="font-bold text-xl mb-4">
              Update Status
            </h2>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option>Pending</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>

            <button
              onClick={handleUpdate}
              className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
            >
              Update Status
            </button>

          </div>

          {/* Summary */}

          <div className="bg-white shadow rounded-xl p-6">

            <h2 className="font-bold text-xl mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{order.products.length}</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Total Price</span>
              <span>${order.totalPrice}</span>
            </div>

            <div className="flex justify-between mb-5">
              <span>Date</span>
              <span>
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>

            <button
              onClick={handleDelete}
              className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600"
            >
              Delete Order
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};