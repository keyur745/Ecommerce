import { configureStore } from "@reduxjs/toolkit";
import userSlice  from "./Reducer/UserSlice";
import productSlice  from "./Reducer/productSlice";
import cartSlice  from "./Reducer/cartSlice";

export const store = configureStore({
      reducer: {
            userReducer : userSlice,
            productReducer: productSlice,
            cartReducer: cartSlice,
      }
})