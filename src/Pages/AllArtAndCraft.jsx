import { useEffect, useState } from "react";
import CartItem from "./SubPages/CartItem";

const AllArtAndCraft = () => {
    const [cartItems, setCartItems] = useState([]);
    useEffect(() => {
        fetch("https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems")
            .then(res => res.json())
            .then(data => setCartItems(data))
    }, [])
    return (
        <div>
            <div className='mt-6 mx-4 md:mx-6 lg:mx-4'>
                <h3 className='text-center text-3xl font-bold text-cyan-700'>All CRAFT ITEM</h3>
                <p className='text-center mt-2 text-gray-600 font-semibold text-base'>A handcrafted craft item created with careful attention to detail and artistic skill. Made from high-quality materials to ensure durability and long-lasting beauty. Each piece reflects creativity and traditional craftsmanship.Perfect for home decor, exhibitions, or artistic collections. Adds a unique and elegant touch to any space.</p>
            </div>
            <div className='grid lg:grid-cols-2 gap-4 mt-6 mx-4 md:mx-6 lg:mx-4'>
                {
                    cartItems.map(cartItem => <CartItem cartItem={cartItem} key={cartItem._id}></CartItem>)
                }
            </div>
        </div>
    );
};

export default AllArtAndCraft;