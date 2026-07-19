import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { OrderContext } from "../../context/OrderContext";

export const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { getOrderById, order, updateOrder, loading } =
    useContext(OrderContext);

  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      const data = await getOrderById(id);
      if (data) {
        setStatus(data.orderStatus);
      }
    };

    fetchOrder();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateOrder(id, {
      orderStatus: status,
    });

    alert("Order Status Updated Successfully");
    navigate("/admin/orders");
  };

  if (loading) {
    return (
      <h1 className="text-center text-2xl font-bold mt-10">
        Loading...
      </h1>
    );
  }

  if (!order) {
    return (
      <h1 className="text-center text-2xl font-bold mt-10">
        Order Not Found
      </h1>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-8">
        Order Details
      </h1>

      {/* Customer Information */}

      <div className="bg-white shadow rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Customer Information
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <p className="text-gray-500">Customer Name</p>
            <p className="font-semibold">
              {order.user?.name}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-semibold">
              {order.user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Shipping Address */}

      <div className="bg-white shadow rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Shipping Address
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <p className="text-gray-500">Address</p>
            <p className="font-semibold">
              {order.shippingAddress?.address}
            </p>
          </div>

          <div>
            <p className="text-gray-500">City</p>
            <p className="font-semibold">
              {order.shippingAddress?.city}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Postal Code</p>
            <p className="font-semibold">
              {order.shippingAddress?.postalCode}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Country</p>
            <p className="font-semibold">
              {order.shippingAddress?.country}
            </p>
          </div>

        </div>
      </div>

      {/* Ordered Products */}

      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <h2 className="text-xl font-semibold mb-5">
          Ordered Products
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-900 text-white">

              <tr>
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-center">Price</th>
                <th className="p-3 text-center">Qty</th>
                <th className="p-3 text-center">Subtotal</th>
              </tr>

            </thead>

            <tbody>

              {order.products?.map((item) => (
                <tr
                  key={item.product?._id}
                  className="border-b"
                >

                  <td className="p-3">
                    <img
                      src={item.product?.image}
                      alt=""
                      className="w-16 h-16 rounded object-cover"
                    />
                  </td>

                  <td className="p-3 font-medium">
                    {item.product?.title}
                  </td>

                  <td className="p-3 text-center">
                    Rs. {item.product?.price}
                  </td>

                  <td className="p-3 text-center">
                    {item.quantity}
                  </td>

                  <td className="p-3 text-center font-semibold">
                    Rs. {item.product?.price * item.quantity}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Order Summary */}

      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <h2 className="text-xl font-semibold mb-5">
          Order Summary
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <p className="text-gray-500">Total Price</p>
            <p className="font-bold text-lg">
              Rs. {order.totalPrice}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Payment Method
            </p>
            <p className="font-semibold">
              {order.paymentMethod}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Order Date</p>
            <p className="font-semibold">
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

        </div>

      </div>

      {/* Update Status */}

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6"
      >

        <h2 className="text-xl font-semibold mb-5">
          Update Order Status
        </h2>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border rounded-lg p-3 mb-6"
        >
          <option>Pending</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>

        <button
          type="submit"
          className="bg-slate-900 hover:bg-amber-500 hover:text-black transition text-white px-8 py-3 rounded-lg font-semibold"
        >
          Update Status
        </button>

      </form>

    </div>
  );
};