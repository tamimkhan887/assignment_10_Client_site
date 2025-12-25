import React, { useContext, useState } from 'react';
import websiteLogo from "../../assets/sculpture_6749585.png";
import { NavLink, useNavigate } from 'react-router-dom';
import { CiMenuBurger } from "react-icons/ci";
import { GiCrossedSabres } from "react-icons/gi";
import AuthContext from '../../Providers/Authcontext';
import { IoLogInOutline } from "react-icons/io5";
import Swal from 'sweetalert2';
import { IoPersonCircle } from "react-icons/io5";

const NavbarFile = () => {
  const { user, loading } = useContext(AuthContext);
  const { signOutUser, setUser } = useContext(AuthContext);
  const [load, setLoad] = useState(true);
  const navigate = useNavigate();
  if (loading) {
    return <div>
      <span className="loading loading-spinner loading-xs"></span>
      <span className="loading loading-spinner loading-sm"></span>
      <span className="loading loading-spinner loading-md"></span>
      <span className="loading loading-spinner loading-lg"></span>
      <span className="loading loading-spinner loading-xl"></span>
    </div>
  }
  const navlinks = <>
    <li className='text-xs'><NavLink to="/" className={({ isActive }) => isActive ? "text-gray-400" : "hover:text-gray-400"}>Home</NavLink></li>
    <li className='text-xs'><NavLink to="/allartcraftitem" className={({ isActive }) => isActive ? "text-gray-400" : "hover:text-gray-400"}>All Art & craft Items</NavLink></li>
    <li className='text-xs'><NavLink to="/addCraftItem" className={({ isActive }) => isActive ? "text-gray-400" : "hover:text-gray-400"}>Add Craft Item</NavLink></li>
    <li className='text-xs'><NavLink to={`/myartcraftitem/email/${user?.email}`} className={({ isActive }) => isActive ? "text-gray-400" : "hover:text-gray-400"}>My Art&Craft List</NavLink></li>
  </>
  const navToHome = () => {
    navigate("/");
  }

  const handleUserSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          title: "User Sign Out Successfull",
          icon: "success",
          draggable: true
        });
        setUser(null);
      })
      .catch(error => {
        Swal.fire({
          icon: "error",
          title: "Invalid",
          text: `${error.code}`,
        });
      })
  }
  return (
    <div>
      <div className='flex justify-between items-center bg-gray-100 py-6 px-10'>
        <div onClick={() => navToHome()} className='flex items-center gap-2 cursor-pointer'>
          {/* Website Logo */}
          <img src={websiteLogo} className='h-6' alt="Website Logo" />
          {/* Website Name */}
          <h3 className='text-base font-bold text-cyan-500'>Sculptery</h3>
        </div>
        <div className='lg:flex list-none gap-4 items-center hidden'>
          {/* Navlinks */}
          {
            navlinks
          }
        </div>
        {
          user ? <div className='lg:flex items-center gap-2 hidden'>
            <img src={user.photoURL} alt="User Image" className='h-10 w-10 rounded-full' />
            <p className='text-cyan-700 font-bold'>{user.displayName}</p>
            <IoLogInOutline onClick={handleUserSignOut} size={30} color='darkcyan' />
          </div> : <div className='lg:flex items-center gap-2 hidden'>
            {/* Login/ register */}
            <button className='btn btn-soft btn-accent'><NavLink to="/login">Log In</NavLink></button>
            <p>/</p>
            <button className='btn btn-soft btn-accent'><NavLink to="/register">Register</NavLink></button>
          </div>
        }
        <div className='lg:hidden' onClick={() => { setLoad(!load) }}>
          {
            load ? <CiMenuBurger size={20} /> : <GiCrossedSabres size={20} />
          }
        </div>
      </div>
      {
        !load &&
        <div className='flex items-center flex-col gap-4 bg-gray-100 absolute w-full lg:w-auto z-10 duration-1000 ease-in pb-4'>
          <div className='text-center list-none lg:hidden flex flex-col gap-4'>
            {/* Navlinks */}
            {
              navlinks
            }

          </div>
          {
            user ? <div className='flex items-center gap-2 lg:hidden'>
              <img src={user.photoURL} alt="" className='h-10 w-10 rounded-full' />
              <p className='text-cyan-700 font-bold'>{user.displayName}</p>
              <IoLogInOutline onClick={handleUserSignOut} size={30} color='darkcyan' />
            </div> : <div className=' flex gap-4 lg:hidden'>
              {/* Login/ register */}
              <NavLink to="/login"><button className='btn btn-soft btn-accent'>Log In</button></NavLink>
              <NavLink to="/register"><button className='btn btn-soft btn-accent'>Register</button></NavLink>
            </div>
          }
        </div>
      }
    </div>
  );
};

export default NavbarFile;