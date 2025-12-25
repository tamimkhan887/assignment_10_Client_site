import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import slide1 from "../assets/1.jpg"
import slide2 from "../assets/2.jpg"
import slide3 from "../assets/3.jpg"
import slide4 from "../assets/4.jpg"
import { useEffect, useState } from 'react';
import CartItem from './SubPages/CartItem';
import ArtCraftCategories from './SubPages/ArtCraftCategories';
import Footer from '../Pages/SubPages/Footer';
const Home = () => {
    const [cartItems, setCartItems] = useState([]);
    useEffect(() => {
        fetch("https://assignment-10-server-site-n8e7w1rgx-md-tamim-khans-projects.vercel.app/cartItems")
            .then(res => res.json())
            .then(data => setCartItems(data))
    }, [])
    return (
        <div>
            <div className='mt-4 md:mt-8 flex justify-between items-center mx-4 md:mx-6 lg:mx-2'>
                <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                >
                    <SwiperSlide><img src={slide1} alt="" className='h-70 md:h-[500px] lg:h-[600px] w-full rounded-2xl' /></SwiperSlide>
                    <SwiperSlide><img src={slide2} alt="" className='h-70 md:h-[500px] lg:h-[600px] w-full rounded-2xl' /></SwiperSlide>
                    <SwiperSlide><img src={slide3} alt="" className='h-70 md:h-[500px] lg:h-[600px] w-full rounded-2xl' /></SwiperSlide>
                    <SwiperSlide><img src={slide4} alt="" className='h-70 md:h-[500px] lg:h-[600px] w-full rounded-2xl' /></SwiperSlide>
                </Swiper>
            </div>
            <div className='mt-6 mx-4 md:mx-6 lg:mx-4'>
                <h3 className='text-center text-3xl font-bold text-cyan-700'>SOME CRAFT ITEM</h3>
                <p className='text-center mt-2 text-gray-600 font-semibold text-base'>A handcrafted craft item created with careful attention to detail and artistic skill. Made from high-quality materials to ensure durability and long-lasting beauty. Each piece reflects creativity and traditional craftsmanship.Perfect for home decor, exhibitions, or artistic collections. Adds a unique and elegant touch to any space.</p>
            </div>
            <div className='grid lg:grid-cols-2 gap-4 mt-6 mx-4 md:mx-6 lg:mx-4'>
                {
                    cartItems.map(cartItem => <CartItem cartItem={cartItem} key={cartItem._id}></CartItem>)
                }
            </div>
            <div>
                <ArtCraftCategories></ArtCraftCategories>
            </div>

        </div>
    );
};

export default Home;