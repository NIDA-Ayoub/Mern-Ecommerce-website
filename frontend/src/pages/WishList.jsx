import React, { useContext, useEffect } from "react";
import { ProductCard } from "../components/ProductCard";
import { WishlistContext } from "../context/WishlistContext";


export const WishList = () => {

    const { wishlist, getWishlist } = useContext(WishlistContext);


    useEffect(() => {
        getWishlist();
    }, []);



    return (

        <section className="max-w-7xl mx-auto px-6 py-12">

            <h1 className="text-4xl font-bold">
                ❤️ My Wishlist
            </h1>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

                {
                    wishlist.map((item) => (

                        <ProductCard
                            key={item._id}
                            product={item.product}
                            wishlistId={item._id}
                            showWishlist={false}
                            showRemove={true}
                        />

                    ))

                }

            </div>


        </section>

    )

}