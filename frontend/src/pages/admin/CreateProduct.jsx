
import React from 'react'
import { nanoid } from 'nanoid';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { asyncCreateProduct } from '../../store/actions/productAction';

const CreateProduct = () => {
  
      const {register, handleSubmit, reset, formState: {errors}} = useForm()

      const navigate = useNavigate();
      const dispatch = useDispatch();

      const CreateProductHandler = (product) => {
            product.id = nanoid();
            dispatch(asyncCreateProduct(product))
            // console.log(product);
            reset();
            navigate('/products')
      }

      const toHomepage = () => {
            navigate('/')
      }


  return (
      <div className='w-[100vw] h-[90vh] px-10 py-15 flex flex-col items-center  bg-neutral-100 font-[aeonik]'>
            <form onSubmit={handleSubmit(CreateProductHandler)} className='w-150 px-8 py-8 rounded-xl  border border-neutral-200 bg-white flex flex-col '>
                      
                        <h1 className=' font-black text-blue-500 text-3xl tracking-wide'>Create Product</h1>
                        {/* <hr /> */}
                        
                        <label className='mt-7' htmlFor="">Image URL <span className="text-red-500 font-bold text-base">{errors?.image?.message}</span></label>
                        <input 
                              {...register("image", {required : "*"})}
                            className=' w-full outline-0 border-neutral-200 border-1 px-2 text-lg  rounded py-1 bg-neutral-100'
                            type="url" 
                        />

                  <div className='flex items-center justify-start gap-5 mt-4'>
                        <div className='w-1/2 flex flex-col'>
                              <label htmlFor="">Title <span className="text-red-500 font-bold text-base">{errors?.title?.message}</span></label>
                              <input 
                                    {...register("title", {required : "*"})}
                              className=' w-full outline-0 border-neutral-200 border-1 px-2 text-lg  rounded py-1 bg-neutral-100'
                              type="text" 
                              />
                        </div>
                        <div className='w-1/2 flex flex-col'>
                              <label htmlFor="">Price <span className="text-red-500 font-bold text-base">{errors?.price?.message}</span> </label>
                              <input  
                              {...register("price", {required : "*"})}
                              className=' w-full outline-0 border-neutral-200 border-1 px-2 text-lg rounded py-1 bg-neutral-100'
                              type="number" 
                              />
                        </div>
                  </div>

                        <label className='mt-4' htmlFor="">Description</label>
                        <textarea
                              {...register('description')} 
                              className=' w-full outline-0 border-neutral-200 border-1 px-2 text-lg  rounded py-1 bg-neutral-100' 
                        ></textarea>

                        <label className='mt-4' htmlFor="">Category</label>
                        <input  
                        {...register("category")}
                        className=' w-1/3 outline-0 border-neutral-200 border-1 px-2 text-lg  rounded py-1 bg-neutral-100'
                        type="text" 
                        />
    
                        <div className='flex justify-end mt-7 gap-3'>  
                              <button onClick={toHomepage} className=' px-7  py-1.5 text-neutral-600 text-lg rounded-4xl cursor-pointer  bg-neutral-100 border-neutral-200 border-1 hover:bg-black/70 hover:text-white '>Cancle</button>
                              <button className=' px-7  py-1.5 text-white text-lg rounded-4xl cursor-pointer  bg-black/90 hover:bg-blue-500 '>Create Product</button>
                        </div>

                </form>
        </div>
  )
}

export default CreateProduct