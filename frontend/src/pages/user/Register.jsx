import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { nanoid } from 'nanoid'
import { asyncRegisterUser } from '../../store/actions/userAction'
import { useDispatch } from 'react-redux';
import {  } from "module";

const Register = () => {

      const {register, handleSubmit, reset, formState: {errors}} = useForm()

      const dispatch = useDispatch();
      const navigate = useNavigate();

      const RegisterHandler = (user) => {
            user.id = nanoid();
            user.isAdmin = false;
            dispatch(asyncRegisterUser(user));
            console.log(user);
            navigate('/login')
      }


  return (
    <div className='w-[100vw] h-[90vh] px-20 py-20 flex flex-col items-center  bg-neutral-100 '>
                <form onSubmit={handleSubmit(RegisterHandler)} className='w-100 px-10 py-10 rounded-2xl shadow-xl bg-white flex flex-col '>
                      
                        <h1 className='text-center font-bold text-2xl '>Register</h1>

                         <input 
                              {...register("username", {required : "Username is required!"})}
                            className=' w-full outline-0 border-b-1 text-lg mt-10'
                            type="text" 
                            placeholder='Username'
                        />
                        <small className="text-red-500 font-thin text-base mt-1 "> {errors?.username?.message}</small>

                        <input  
                        {...register("email", {required : "Email can not be empty! "})}
                        className=' w-full outline-0 border-b-1 text-lg mt-7'
                        type="email" 
                        placeholder='Email'
                        />
                        <small className="text-red-500 font-thin text-base mt-1 "> {errors?.email?.message}</small>

                        <input
                        {...register('password', 
                              {
                                    required: "Password is required!",
                                    minLength: { value: 6, message: "Password must be at least 6 characters"}
                        })} 
                        type="password"
                        className=' w-full outline-0 border-b-1 text-lg mt-7' 
                        placeholder='Password'
                        />
                        <small className="text-red-500 font-thin text-base mt-1 "> {errors?.password?.message}</small>
    
                        <div className='flex justify-center mt-10'>
                                    <button className=' px-15  py-1.5 text-white text-lg rounded cursor-pointer  bg-blue-600 hover:bg-blue-500 '>Register</button>
                        </div>

                        <Link to="/login">
                              <p className='text-blue-600 cursor-pointer text-s mt-5'> Already have an Account ?</p>
                        </Link>
                </form>
        </div>
  )
}

export default Register