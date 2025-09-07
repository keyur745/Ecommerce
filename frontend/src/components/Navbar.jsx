import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { asyncLogoutUser } from '../store/actions/userAction';


const Navbar = () => {

      const dispatch = useDispatch();
      const navigate = useNavigate();

      const user = useSelector((state) => state.userReducer.users);
      // console.log(user);

      const LogoutHandler = () => {
            dispatch(asyncLogoutUser());
            navigate('/login');
      }

  return (
    <nav className='w-[100vw] h-[10vh] py-5 px-20 bg-black text-white flex justify-center items-center gap-5 transition-all .2s '>

      <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/">Home</NavLink>
      <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/products">Products</NavLink>

      {user ? (<>
            <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/admin/create-product">Create Product</NavLink>

            <button onClick={LogoutHandler} className='  py-1 px-3 cursor-pointer text-red-600 bg-neutral-800 rounded hover:bg-red-400'>Logout</button>

      </>) : (<>
            <NavLink className= { (e) => e.isActive ? 'py-1 px-3 bg-white text-black rounded' : " hover:py-1 hover:px-3 hover:bg-neutral-800 hover:rounded py-1 px-3"} to="/login">Login</NavLink>
      </>)}


      {/* <NavLink to="/cart">Cart</NavLink> */}
    </nav>
  )
}

export default Navbar