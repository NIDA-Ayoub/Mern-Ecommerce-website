import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
export const ProductDetails = () => {
    const { id } = useParams();
    const { product, loading, getProduct } = useContext(ProductContext);
    const [count, setCount] = useState(1)

    useEffect(() => {
        getProduct(id);
    }, [id]);

    if (loading) {
        return <h1 className="text-center mt-20">Loading...</h1>;
    }

    if (!product) {
        return (
            <div className="text-center mt-20 text-2xl font-bold">
                Product Not Found
            </div>
        );
    }


    return (
        <section className="bg-gray-100 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-6">

                <div className="bg-white rounded-2xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Product Image */}
                    <div>
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-125 object-cover rounded-xl"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col justify-center">

                        <span className="text-amber-600 font-semibold">
                            {product.category?.title}
                        </span>

                        <h1 className="text-4xl font-bold text-slate-900 mt-2">
                            {product.title}
                        </h1>

                        <p className="text-yellow-500 text-lg mt-3">
                            {"⭐".repeat(product.rating)}
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-4">
                            ${product.price}
                        </h2>

                        <p className="text-gray-600 leading-7 mt-6">
                            {product.description}
                        </p>

                        <p className="mt-6">
                            <span className="font-semibold">Stock:</span>
                            <span className="text-green-600 ml-2">In Stock</span>
                        </p>

                        {/* Quantity */}
                        <div className="flex items-center gap-4 mt-8">
                            <button
                                onClick={() => {
                                    if (count > 1) {
                                        setCount(count - 1);
                                    }
                                }}
                                className="bg-gray-200 px-4 py-2 rounded-lg"
                            >
                                -
                            </button>

                            <span className="text-xl font-semibold">{count}</span>

                            <button
                                onClick={() => setCount(count + 1)}
                                className="bg-gray-200 px-4 py-2 rounded-lg"
                            >
                                +
                            </button>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 mt-8">

                            <button className="bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-amber-500 hover:text-black transition">
                                Add to Cart
                            </button>

                            <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-red-500 hover:text-white transition">
                                ❤️ Wishlist
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};