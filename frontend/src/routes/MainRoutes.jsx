import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ProductDetails from '../pages/admin/ProductDetails'
import CreateProduct from '../pages/admin/CreateProduct'
import UserProfile from '../pages/user/UserProfile'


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
                        <Route path="/user-profile" element={ <UserProfile />} />
                        
                        <Route path='/admin/create-product' element={ <CreateProduct/> }/>
                        {/* <Route path='/cart' element={ <Cart/> }/> */}
                  </Routes>
            </div>
      </>   
  )
}

export default MainRoutes