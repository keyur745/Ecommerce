import React from 'react'
import {  useSelector } from 'react-redux'
import { NavLink} from 'react-router-dom'


const Navbar = () => {

      const user = useSelector((state) => state.userReducer.users);
      // console.log(user);


  return (
    <nav className='w-[100vw] h-[10vh] py-5 px-20 bg-black text-white flex justify-center items-center gap-5 transition-all .2s '>

      <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/">Home</NavLink>
      <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/products">Products</NavLink>

      {user ? (<>
            {user && user?.isAdmin &&  <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/admin/create-product">Create Product</NavLink>}
           
            <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"}  to="/user-profile" >Settings</NavLink>

      </>) : (<>
            <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/login">Login</NavLink>
      </>)}


      {/* <NavLink to="/cart">Cart</NavLink> */}
    </nav>
  )
}

export default Navbar