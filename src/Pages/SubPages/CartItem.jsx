import React from 'react';
import { NavLink } from 'react-router-dom';

const CartItem = ({ cartItem }) => {
    const { _id,
        itemName,
        image,
        description,
    } = cartItem;
    return (
        <div className='border p-4 rounded-lg border-cyan-700 shadow-xl'>
            <h3 className='text-2xl font-semibold mb-3 text-cyan-700'>{itemName}</h3>
            <img src={image} alt="" className='rounded-xl lg:h-[350px] w-full' />
            <p className='text-gray-500 mt-4 font-semibold text-sm'>{description}</p>
            <button className='btn btn-soft btn-info mt-3'><NavLink to={`/viewDetails/id/${_id}`}>View Details</NavLink></button>
        </div>
    );
};

export default CartItem;