import { useState } from "react";
import api from "../api/axios";
import { createContext } from "react";

export const OrderContext = createContext();
export const OrderProvider = ({ children }) => {
   const [error, setError] = useState(null);
   const [loading, setLoading] = useState(false);
   const [orders, setOrders] = useState([]);
   const [order, setOrder] = useState(null);

   // create order

   const createOrder = async (data) => {
      try {
         setLoading(true);
         setError(null);

         const token = localStorage.getItem("token");

         const res = await api.post("/order", data, {
            headers: {
               Authorization: `Bearer ${token}`,
            },
         });

         return res.data;
      } catch (error) {
         setError(error.response?.data?.message || "Something went wrong");
         throw error;
      } finally {
         setLoading(false);
      }
   };



   // get All Orders 
   const getOrders = async () => {
      try {
         setLoading(true);
         setError(null);
         const res = await api.get('/order');
         setOrders(res.data);
         return res.data;

      } catch (error) {
         console.error(error.message);


      } finally {
         setLoading(false);
      }
   }

   // gat single Order

   const getOrderById = async (id) => {
      try {
         setLoading(true);
         setError(null);
         const res = await api.get(`/order/${id}`);
         setOrder(res.data);
         return res.data;

      } catch (error) {
         console.error(error.message);


      } finally {
         setLoading(false);
      }

   }

   // update order 

   const updateOrder = async (id, data) => {
      try {
         setLoading(true);
         setError(null);
         const token = localStorage.getItem('token');
         const res = await api.put(`/order/${id}`, data, {
            headers: {
               Authorization: `Bearer ${token}`
            }
         })
         setOrder(res.data);

         return res.data;

      } catch (error) {
         console.error(error.message);

      } finally {
         setLoading(false)
      }
   }

   // delete order 

   const deleteOrder = async (id) => {
      try {
         setLoading(true);
         setError(null);
         const token = localStorage.getItem('token');
         await api.delete(`/order/${id}`, {
            headers: {
               Authorization: `Bearer ${token}`,
            },
         });

         setOrders((prev) =>
            prev.filter((order) => order._id !== id)
         );

      } catch (error) {
         console.error(error.message);

      } finally {
         setLoading(false)
      }
   }
   const getAllOrders = async () => {
      try {
         setLoading(true);
         setError(null);

         const res = await api.get("/order/all");

         setOrders(res.data);

         return res.data;
      } catch (error) {
         setError(error.response?.data?.message || "Something went wrong");
      } finally {
         setLoading(false);
      }
   };

   return (
      <OrderContext.Provider value={{
         error,
         loading,
         order,
         orders,
         getOrders,
         getOrderById,
         updateOrder,
         deleteOrder,
         createOrder,
         getAllOrders
      }}>
         {children}
      </OrderContext.Provider>
   )
}