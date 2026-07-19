import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { ProductCard } from "../components/ProductCard";

export const Shop = () => {

    const { products, getProducts, loading } = useContext(ProductContext);

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");



    useEffect(() => {
        getProducts();
    }, []);

    const filteredProducts = products
        .filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {

            if (sort === "low") {
                return a.price - b.price;
            }

            if (sort === "high") {
                return b.price - a.price;
            }

            return 0;

        });


    return (
        <section className="bg-gray-100 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-slate-900">
                        Shop
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Discover amazing products at great prices.
                    </p>
                </div>


                {/* Search + Filters */}
                <div className="mt-10 flex flex-col md:flex-row gap-4 justify-between items-center">

                    <input
                        type="text"
                        placeholder="Search your favourite product..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full md:w-1/2 px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />


                    <div className="flex gap-4">

                        <select className="px-4 py-3 rounded-lg border">
                            <option>All Categories</option>
                        </select>


                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-4 py-3 rounded-lg border"
                        >
                            <option value="">
                                Sort By
                            </option>

                            <option value="low">
                                Price: Low to High
                            </option>

                            <option value="high">
                                Price: High to Low
                            </option>

                        </select>

                    </div>

                </div>


                {/* Products */}

                {
                    loading ? (
                        <h2 className="text-center mt-10">
                            Loading Products...
                        </h2>
                    )
                        :
                        (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

                                {
                                    filteredProducts.map((product) => (
                                        <ProductCard
                                            key={product._id}
                                            product={product}
                                        />
                                    ))
                                }

                            </div>
                        )
                }


            </div>
        </section>
    );
};