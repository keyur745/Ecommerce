import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import { asyncUpdateProduct } from "../../store/actions/productAction";
import { asyncDeleteProduct } from "../../store/actions/productAction";

const ProductDetails = () => {

      const {id} = useParams();
      
      const {
                  productReducer : { products } ,
                  userReducer : { users } ,
      } = useSelector((state) => state );


      const product = products.find((product) => product.id === id);
      // console.log(product, users);


      const {register, handleSubmit, reset, formState: {errors}} = useForm({
            defaultValues:{
                  image: product?.image,
                  title: product?.title,
                  price: product?.price,
                  description: product?.description,
                  category: product?.category,
            }
      })

      const navigate = useNavigate();
      const dispatch = useDispatch();

      const UpdateProductHandler = (product) => {
            dispatch(asyncUpdateProduct(id, product))
      }

      const DeleteHandler = () => {
            dispatch(asyncDeleteProduct(id));
            navigate('/products');
      }

  return ( product ? (
      <div className="w-full overflow-x-hidden">
            <div className="w-full px-4 md:px-10 lg:px-20 py-10 flex flex-wrap gap-10 overflow-x-hidden">
                  <div className="group flex-1 min-w-[300px] py-3 rounded-2xl bg-neutral-200 flex justify-center items-center">
                        <img
                              className="h-[500px] object-cover group-hover:scale-109 transition duration-500"
                              src={product.image}
                              alt=""
                        />
                  </div>

                  <div className="flex-1 min-w-[300px] py-3 px-1">
                        <p className="w-fit px-5 py-1 ml-5 border-neutral-300 border rounded-3xl text-sm">{product.category}</p>
                        <h1 className="text-4xl font-bold mt-7">{product.title}</h1>
                        <div className="group w-1/2 flex items-center gap-7">
                              <h2 className="text-3xl text-red-600 font-bold mt-4 tracking-wide ">${product.price}</h2>
                              <h2 className="opacity-0 group-hover:opacity-30 text-3xl  line-through font-bold mt-4 tracking-wide">$120</h2>

                        </div>
                        <div className="w-full flex items-center mt-10 gap-6 ">
                              <button className="px-20 py-4 bg-black text-sm text-white font-light rounded-4xl hover:bg-neutral-700">ADD TO CART</button>
                              <i className=" ri-poker-hearts-line px-1.5 py-1 rounded-4xl text-3xl text-rose-500 cursor-pointer bg-rose-100 border-6 border-rose-100 hover:border-rose-50"></i>
                        </div>

                        <div className="w-full px-3 py-1.5 text-sm text-neutral-400 border-neutral-200 border rounded-xl  font-thin tracking-wide mt-10 "> 
                              <div className="text-sm text-neutral-800 font-bold mb-2" >Description </div> 
                              {product.description}
                        </div>
                  </div>
            </div>

            {users && users?.isAdmin && (
              <div className="w-full px-4 md:px-10 lg:px-20 py-15 flex justify-center bg-neutral-50 overflow-x-hidden">
                  <form
                        onSubmit={handleSubmit(UpdateProductHandler)}
                        className="w-full max-w-2xl px-6 py-8 rounded-xl border border-neutral-300 bg-white flex flex-col"
                  > 
                              <h1 className=' font-black text-blue-500 text-3xl tracking-wide'>Update Product</h1>
                              
                              <label className='mt-7 text-neutral-400' htmlFor="">Image URL</label>
                              <input 
                                    {...register("image")}
                              className=' outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100'
                              type="url" 
                              />

                        <div className='w-full flex items-center justify-start gap-5 mt-4'>
                              <div className=' flex-1 flex-col'>
                                    <label className="text-neutral-400" htmlFor="">Title </label>
                                    <input 
                                          {...register("title")}
                                    className=' w-full outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100'
                                    type="text" 
                                    />
                              </div>
                              <div className='flex-1 flex-col'>
                                    <label className="text-neutral-400" htmlFor="">Price </label>
                                    <input  
                                    {...register("price")}
                                    className=' w-full outline-0 border-neutral-200 border-1 px-2 text-m rounded py-1.5 tracking-wide bg-neutral-100'
                                    type="number" 
                                    />
                              </div>
                        </div>

                              <label className='mt-4 text-neutral-400' htmlFor="">Description</label>
                              <textarea
                                    {...register('description')} 
                                    className=' w-full outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100' 
                              ></textarea>

                              <label className='mt-4 text-neutral-400' htmlFor="">Category</label>
                              <input  
                              {...register("category")}
                              className=' w-1/3 outline-0 border-neutral-200 border-1 px-2 text-m  rounded py-1.5 tracking-wide bg-neutral-100'
                              type="text" 
                              />
      
                              <div className='w-full flex justify-end mt-7 gap-3'>  
                                    <button className=' px-10 py-2.5 text-white text-m rounded-4xl cursor-pointer  bg-black/90 hover:bg-blue-600 '>Update Product</button>
                                    <button type="button" onClick={DeleteHandler} className=' px-10 py-2.5 text-white text-m rounded-4xl cursor-pointer  bg-red-500 hover:bg-red-700 '>Delete Product</button>
                              </div>
                  </form>
              </div>
            )}
      </div>
    ) : (
           "Loading..." 
      ) 
)
}

export default ProductDetails