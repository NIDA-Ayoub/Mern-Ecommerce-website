import React, { useContext, useEffect } from "react";
import { DashboardCard } from "../components/DashboardCard";

import { ProductContext } from "../../context/ProductContext";
import { CategoryContext } from "../../context/CategoryContext";
import { UserContext } from "../../context/UserContext";
import { OrderContext } from "../../context/OrderContext";

export const Dashboard = () => {

  const { products, getProducts } = useContext(ProductContext);
  const { categories, getCategories } = useContext(CategoryContext);
  const { users, getUsers } = useContext(UserContext);
  const { orders, getOrders } = useContext(OrderContext);

  useEffect(() => {
    getProducts();
    getCategories();
    getUsers();
    getOrders();
  }, []);

  const revenue = orders.reduce(
    (total, order) => total + order.totalPrice,
    0
  );

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-slate-900">
        Welcome Admin 👋
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your ecommerce store.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

        <DashboardCard
          title="Products"
          count={products.length}
          icon="📦"
        />

        <DashboardCard
          title="Categories"
          count={categories.length}
          icon="🗂"
        />

        <DashboardCard
          title="Users"
          count={users.length}
          icon="👥"
        />

        <DashboardCard
          title="Orders"
          count={orders.length}
          icon="📋"
        />

      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Revenue
        </h2>

        <h1 className="text-5xl font-bold text-green-600">
          Rs. {revenue}
        </h1>

      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6">
          Recent Orders
        </h2>

        <div className="space-y-4">

          {orders.slice(0,5).map((order)=>(
            <div
              key={order._id}
              className="flex justify-between border-b pb-3"
            >

              <div>

                <h3 className="font-semibold">
                  {order.user?.username}
                </h3>

                <p className="text-gray-500">
                  {order.orderStatus}
                </p>

              </div>

              <h2 className="font-bold">
                Rs. {order.totalPrice}
              </h2>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}