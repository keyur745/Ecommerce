import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncDeleteProduct, asyncLogoutUser, asyncUpdateUser } from "../../store/actions/userAction";

const UserProfile = () => {

            const users = useSelector((state) => state.userReducer.users)

      
            const {register, handleSubmit, reset, formState: {errors}} = useForm({
                  defaultValues: {
                        username: users?.username,
                        email: users?.email,
                        password: users?.password,
                  }
            })
      
            const navigate = useNavigate();
            const dispatch = useDispatch();
      
            const UpdateUserHandler = (user) => {
                  dispatch(asyncUpdateUser(users.id, user))
                  
            }
      
            const DeleteUserHandler = () => {
                  dispatch(asyncDeleteProduct(users.id));
                  navigate('/login');
            }

            const LogoutHandler = () => {
                  dispatch(asyncLogoutUser());
                  navigate('/login');
            }


  return (
    <div className="relative w-full px-40 h-[90vh] flex items-center justify-around bg-neutral-100">

      <h1 className="absolute z-1 -left-30 rotate-[-90deg] text-9xl font-black text-white">User Profile</h1>

      <div className="h-full px-10 py-20 bg-white flex flex-col items-center justify-start gap-2">
            {/* <h2 >User Profile</h2> */}
            <img className="w-[200px] h-[200px] object-cover object-top rounded-3xl" src={users?.profilePic} alt="" />
            <h1 className="text-3xl font-bold ">{users?.username}</h1>
            <h1 className="text-lg text-neutral-400 font-light ">{users?.email}</h1>
      </div>
      


      <form
        onSubmit={handleSubmit(UpdateUserHandler)}
        className="w-full max-w-lg px-6 py-8 rounded-xl border border-neutral-300 bg-white flex flex-col"
      >
            <div className="w-full flex items-center justify-between mb-5 ">
                  <h1 className=" font-black text-blue-500 text-4xl tracking-wide"> Update User </h1>
                  <button
                        type="button"
                        onClick={LogoutHandler}
                        className="w-fit tracking-wide px-5 py-1.5 bg-red-500 text-white text-m rounded-4xl cursor-pointer  hover:bg-red-700 hover:text-white "
                  >
                        Logout
                  </button>
            </div>
            
            <div className="w-full h-[1px] bg-neutral-300"></div>

        <label className="mt-5 text-neutral-400" htmlFor="">
          Profile Picture
        </label>
        <input
          {...register("profilePic")}
          className=" outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100"
          type="url"
        />

        <label className="mt-5 text-neutral-400" htmlFor="">
          Username
        </label>
        <input
          {...register("username")}
          className=" outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100"
          type="text"
        />

        <label className="mt-7 text-neutral-400" htmlFor="">
          Email
        </label>
        <input
          {...register("email")}
          className=" outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100"
          type="email"
        />

        <label className="mt-7 text-neutral-400" htmlFor="">
          Password
        </label>
        <input
          {...register("password")}
          className=" outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100"
          type="password"
        />

        <div className="w-full flex justify-end mt-7 gap-3">
          <button className=" px-10 py-2 text-white text-m rounded-4xl cursor-pointer  bg-black/90 hover:bg-blue-600 ">
            Update User
          </button>
          <button
            type="button"
            onClick={DeleteUserHandler}
            className=" px-10 py-2 text-white text-m rounded-4xl cursor-pointer  bg-red-500 hover:bg-red-700 "
          >
            Delete User
          </button>
        </div>

      </form>

    </div>
  );

};

export default UserProfile;
