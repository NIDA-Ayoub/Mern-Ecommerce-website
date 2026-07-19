import { createContext, useState } from "react";
import api from "../api/axios";

export const CartContext = createContext();


export const CartProvider = ({children}) => {

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);


    // Get Cart
    const getCart = async () => {

        try {

            setLoading(true);

            const res = await api.get("/cart");

            setCart(res.data);

        } catch(error){

            console.log(error.response?.data);

        } finally {

            setLoading(false);

        }

    };



    // Add To Cart
    const addToCart = async(productId)=>{

        try{

            const res = await api.post("/cart",{
                product: productId,
                quantity: 1
            });


            getCart();

        }catch(error){

            console.log(error.response?.data);

        }

    };



    // Update Quantity
    const updateQuantity = async(id, quantity)=>{

        try{

            await api.put(`/cart/${id}`,{
                quantity
            });


            setCart((prev)=>
                prev.map((item)=>
                    item._id === id
                    ? {...item, quantity}
                    : item
                )
            );


        }catch(error){

            console.log(error.response?.data);

        }

    };



    // Remove Cart Item
    const removeFromCart = async(id)=>{

        try{

            await api.delete(`/cart/${id}`);


            setCart((prev)=>
                prev.filter(item=>item._id !== id)
            );


        }catch(error){

            console.log(error.response?.data);

        }

    };



    // Clear Cart
    const clearCart = async()=>{

        try{

            await api.delete("/cart");

            setCart([]);

        }catch(error){

            console.log(error.response?.data);

        }

    };



    return(

        <CartContext.Provider

        value={{
            cart,
            loading,
            getCart,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart
        }}

        >

        {children}

        </CartContext.Provider>

    )

}