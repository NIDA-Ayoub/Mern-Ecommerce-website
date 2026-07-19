import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../../context/OrderContext";

export const AdminOrders = () => {
  const {
    loading,
    error,
    orders,
    getAllOrders,
  } = useContext(OrderContext);

  useEffect(() => {
    getAllOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <h1 className="text-2xl font-bold">Loading Orders...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <h1 className="text-red-500 text-center text-xl">
        {error}
      </h1>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-slate-900">
          Customer Orders
        </h1>

        <Link
          to="/admin/dashboard"
          className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-amber-500 hover:text-black transition"
        >
          Dashboard
        </Link>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        {orders.length === 0 ? (

          <div className="text-center py-12 text-gray-500 text-xl">
            No Orders Found
          </div>

        ) : (

          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

            <thead className="bg-slate-900 text-white">

              <tr>

                <th className="p-4 text-left">Order ID</th>

                <th className="p-4 text-left">Customer</th>

                <th className="p-4 text-left">Email</th>

                <th className="p-4 text-center">Items</th>

                <th className="p-4 text-center">Payment</th>

                <th className="p-4 text-center">Total</th>

                <th className="p-4 text-center">Status</th>

                <th className="p-4 text-center">Date</th>

                <th className="p-4 text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-medium">
                    #{order._id.slice(-6)}
                  </td>

                  <td className="p-4">
                    {order.user?.username}
                  </td>

                  <td className="p-4">
                    {order.user?.email}
                  </td>

                  <td className="p-4 text-center">
                    {order.products.length}
                  </td>

                  <td className="p-4 text-center">
                    {order.paymentMethod}
                  </td>

                  <td className="p-4 text-center font-semibold">
                    Rs. {order.totalPrice}
                  </td>

                  <td className="p-4 text-center">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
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

                  </td>

                  <td className="p-4 text-center">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-center">

                    <Link
                      to={`/admin/orders/${order._id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                    >
                      View
                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
};