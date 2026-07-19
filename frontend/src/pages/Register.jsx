import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Register = ({ onSwitch }) => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { registerUser , loading ,error} = useContext(AuthContext);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      await registerUser({username,email,password});
      navigate('/')

    }catch(error){
      console.log("register error",error);
      
    }
  }

  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900">
            Welcome Back 👋
          </h1>
          <p className="text-gray-500 mt-2">
            Register to continue shopping.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
           {error && (
            <p className="text-red-500 text-center mb-4">
              {error}
            </p>
          )}

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="text-amber-600 hover:underline"
            >
              Forgot Password?
            </button>

          </div>

          <button
            type="submit"
           disabled={loading}
            className="w-full bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-amber-500 hover:text-black transition"
          >
           {loading ? "loading.....":"Register"}
          </button>

        </form>

        {/* login */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Already have an account?
            <button onClick={onSwitch} className="ml-2 text-amber-600 font-semibold hover:underline">
              Login
            </button>
          </p>
        </div>

      </div>
    </section>
  );
};
