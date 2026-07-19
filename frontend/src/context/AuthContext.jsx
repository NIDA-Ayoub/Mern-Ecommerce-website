import { useState } from "react";
import { createContext } from "react";
import api from "../api/axios";
import { useEffect } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const registerUser = async (data) => {
        try {
            setLoading(true);
            setError("");

            const response = await api.post("/users/register", data);

            setUser(response.data);

            localStorage.setItem("token", response.data.token);

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
            throw error;
        } finally {
            setLoading(false);
        }
    };
    const loginUser = async (data) => {
        try {
            setLoading(true);
            setError("");

            const response = await api.post("/users/login", data);

            setUser(response.data);

            localStorage.setItem("token", response.data.token);

        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
            throw error;
        } finally {
            setLoading(false);
        }
    }
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null)
    }

    const getProfile = async () => {
        try {
            setLoading(true);

            console.log("Token:", localStorage.getItem("token"));

            const response = await api.get("/users/profile");

            console.log("Profile Response:", response.data);

            setUser(response.data);

        } catch (error) {
            console.log("Profile Error:", error.response);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            getProfile();
        } else {
            setLoading(false);
        }
    }, []);



    return (
        <AuthContext.Provider value={{
            getProfile,
            registerUser,
            loginUser,
            logout,
            user,
            loading,
            error,
        }}>
            {children}
        </AuthContext.Provider>
    );
};