import { createContext, useState } from "react";
import api from "../api/axios";
import { data } from "react-router-dom";
export const ProductContext = createContext();
export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await api.get("/products");

            setProducts(res.data);

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };
    const getProduct = async (id) => {
        try {
            setLoading(true);
            setError(null);

            const res = await api.get(`/products/${id}`);

            setProduct(res.data);

            return res.data;

        } catch (error) {
            console.log(error.response?.data);

            setError(error.response?.data?.message || "Something went wrong");

            throw error;
        } finally {
            setLoading(false);
        }
    };

    const createProduct = async (data) => {
        try {

            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("price", data.price);
            formData.append("category", data.category);
            formData.append("stock", data.stock);
            formData.append("image", data.image);

            const res = await api.post("/products", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setProducts((prev) => [...prev, res.data]);

        } catch (error) {
            console.log(error.response?.data);
            setError(error.response?.data?.message || "Something went wrong");
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const updateProduct = async (id, data) => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const res = await api.put(`/products/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setProduct(res.data);

            return res.data;

        } catch (error) {
            console.log(error.response?.data);
            setError(error.response?.data?.message || "Something went wrong");
            throw error;
        } finally {
            setLoading(false);
        }
    };
    const deleteProduct = async (id) => {
        try {
            setLoading(true);
            setError(null);

            await api.delete(`/products/${id}`);

            setProducts((prev) => prev.filter((product) => product._id !== id));

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };
   const getProductsByCategory = async (id) => {
  try {
    setLoading(true);
    setError(null);

    const res = await api.get(`/products/category/${id}`);

    setProducts(res.data);

    return res.data;
  } catch (error) {
    setError(error.response?.data?.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};


    return (
        <ProductContext.Provider value={{
            products,
            product,
            loading,
            error,
            getProducts,
            getProduct,
            createProduct,
            updateProduct,
            deleteProduct,
            getProductsByCategory
        }}
        >
            {children}
        </ProductContext.Provider >
    )
}