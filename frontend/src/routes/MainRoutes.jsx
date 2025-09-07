import { Route, Routes } from 'react-router-dom'
import Home  from "../pages/user/Home.jsx";
import Products  from "../pages/user/Products.jsx";
import Login  from "../pages/user/Login.jsx";
import Register  from "../pages/user/Register.jsx";
import CreateProduct from '../pages/admin/CreateProduct.jsx';
import ProductDetails from '../pages/admin/ProductDetails.jsx';

const MainRoutes = () => {
  return (
      <>
            <div className='w-full max-h-screen '>
                  <Routes >
                        <Route path='/' element={ <Home/> }/>
                        <Route path='/products' element={ <Products/> }/>
                        <Route path='/login' element={ <Login/> }/>
                        <Route path='/register' element={ <Register/> }/>
                        <Route path="/product-det/:id" element={ <ProductDetails />} />
                        
                        <Route path='/admin/create-product' element={ <CreateProduct/> }/>
                        {/* <Route path='/cart' element={ <Cart/> }/> */}
                  </Routes>
            </div>
      </>   
  )
}

export default MainRoutes