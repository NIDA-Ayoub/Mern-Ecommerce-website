import { createContext, useState } from "react";
import api from "../api/axios";

export const CategoryContext = createContext();
export const CategoryProvider = ({ children }) => {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false)
    const [category, setCategory] = useState(null);
    const [categories, setCategories] = useState([])

    // get All categories
    const getCategories = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await api.get('/category');
            setCategories(res.data);
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // get category 
    const getCategory = async (id) => {
        try {
            setLoading(true);
            setError(null);
            const res = await api.get(`/category/${id}`);
            setCategory(res.data);
            return res.data;
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }

    }

    // create category

    const createCategory = async (data) => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("image", data.image);

            const res = await api.post("/category", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setCategories((prev) => [...prev, res.data]);

            return res.data;
        } catch (error) {
            console.log(error.response?.data);
            setError(error.response?.data?.message || "Something went wrong");
            throw error;
        } finally {
            setLoading(false);
        }
    };

    //update category

    const updateCategory = async (id, data) => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const res = await api.put(
                `/category/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setCategories((prev) =>
                prev.map((cat) =>
                    cat._id === id ? res.data : cat
                )
            );

            return res.data;

        } catch (error) {
            setError(error.response?.data?.message);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    //delete category

    const deleteCategory = async (id) => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            await api.delete(`/category/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setCategories((prev) =>
                prev.filter((category) => category._id !== id)
            );

        } catch (error) {
            console.log(error.response?.data);

            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };




    return (

        <CategoryContext.Provider
            value={{
                categories,
                category,
                loading,
                error,
                getCategories,
                getCategory,
                createCategory,
                updateCategory,
                deleteCategory,
            }}
        >
            {children}
        </CategoryContext.Provider>
    )
}