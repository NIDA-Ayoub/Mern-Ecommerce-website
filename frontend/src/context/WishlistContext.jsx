import { createContext, useState } from "react";
import api from "../api/axios";

export const WishlistContext = createContext();


export const WishlistProvider = ({children}) => {

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);


    // Get Wishlist
    const getWishlist = async () => {
        try {

            setLoading(true);

            const res = await api.get("/wishlist");

            setWishlist(res.data);

        } catch(error){
            console.log(error.response?.data);

        } finally {
            setLoading(false);
        }
    };


    // Add Wishlist
    const addToWishlist = async(productId)=>{

        try{

            const res = await api.post("/wishlist",{
                product: productId
            });

            setWishlist((prev)=>[
                ...prev,
                res.data
            ]);

        }catch(error){
            console.log(error.response?.data);
        }

    };


    // Remove Wishlist
    const removeFromWishlist = async(id)=>{

        try{

            await api.delete(`/wishlist/${id}`);

            setWishlist((prev)=>
                prev.filter(item=>item._id !== id)
            );

        }catch(error){
            console.log(error.response?.data);
        }

    };


    return(
        <WishlistContext.Provider
        value={{
            wishlist,
            loading,
            getWishlist,
            addToWishlist,
            removeFromWishlist
        }}
        >
            {children}
        </WishlistContext.Provider>
    )

}