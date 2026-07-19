import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export const ProductCard = ({
    product,
    showWishlist = true,
    showRemove = false,
    wishlistId,
    showCartButton = true,
}) => {


    const { addToWishlist, removeFromWishlist } = useContext(WishlistContext);


    const handleWishlist = (e) => {
        e.preventDefault();

        addToWishlist(product._id);
    };


    const handleRemove = (e) => {
        e.preventDefault();

        removeFromWishlist(wishlistId);
    };
    const { addToCart } = useContext(CartContext);

    return (

        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group">


            {/* Product Image */}
            <Link to={`/product/${product._id}`}>

                <div className="overflow-hidden">

                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                    />

                </div>


                <div className="p-5">

                    <span className="text-sm text-amber-600 font-semibold">
                        {product.category?.title}
                    </span>


                    <h2 className="text-xl font-bold text-slate-900 mt-2">
                        {product.title}
                    </h2>


                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                        {product.description}
                    </p>


                    <div className="flex justify-between items-center mt-4">

                        <span className="text-2xl font-bold">
                            ${product.price}
                        </span>


                        <span className="text-yellow-500">
                            {"⭐".repeat(product.rating || 0)}
                        </span>

                    </div>

                </div>

            </Link>



            {/* Buttons */}
            <div className="flex gap-3 px-5 pb-5">


                {showCartButton && (

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product._id);
                        }}
                        className="flex-1 bg-slate-900 text-white py-3 rounded-lg hover:bg-amber-500 hover:text-black transition"
                    >
                        Add to Cart
                    </button>

                )}



                {showWishlist && (

                    <button
                        onClick={handleWishlist}
                        className="w-12 h-12 rounded-lg border border-gray-300 hover:bg-red-500 hover:text-white transition"
                    >
                        ❤️
                    </button>

                )}



                {showRemove && (

                    <button
                        onClick={handleRemove}
                        className="w-12 h-12 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
                    >
                        🗑
                    </button>

                )}


            </div>


        </div>

    );
};