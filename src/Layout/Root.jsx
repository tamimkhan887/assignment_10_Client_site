import React from 'react';
import { Outlet } from 'react-router-dom';
import NavbarFile from '../Pages/SubPages/NavbarFile';
import Footer from '../Pages/SubPages/Footer';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <NavbarFile></NavbarFile>
            <Outlet></Outlet>
            <div className='mt-10'>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default Root;