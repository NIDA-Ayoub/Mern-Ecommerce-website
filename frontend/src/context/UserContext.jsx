import { createContext, useState } from "react";
import api from "../api/axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Get All Users
    const getUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const res = await api.get("/users", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUsers(res.data);
            return res.data;
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // Get Single User
    const getUser = async (id) => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const res = await api.get(`/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUser(res.data);

            return res.data;
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // Update Role
    const updateUser = async (id, data) => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const res = await api.put(`/users/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUser(res.data);

            setUsers((prev) =>
                prev.map((u) =>
                    u._id === id ? res.data : u
                )
            );

            return res.data;
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // Delete User
    const deleteUser = async (id) => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            await api.delete(`/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUsers((prev) =>
                prev.filter((u) => u._id !== id)
            );
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <UserContext.Provider
            value={{
                users,
                user,
                loading,
                error,
                getUsers,
                getUser,
                updateUser,
                deleteUser,
            }}
        >
            {children}
        </UserContext.Provider>
    );
};