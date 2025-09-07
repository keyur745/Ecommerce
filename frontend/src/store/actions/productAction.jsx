import axios from "../../api/axiosconfig";
import { loadproduct } from "../Reducer/productSlice";


export const asyncLoadProducts = () => async ( dispatch, setState) => {
      try {
            const {data} = await axios.get('/products');
            dispatch(loadproduct(data));        // this will store the data into products of productSlice.
            // console.log(data);
      } 
      catch (error) {
            console.log(error);
      }
}

export const asyncCreateProduct = (product) => async (dispatch, setState) => {
      try {
            await axios.post('/products', product);
            dispatch(asyncLoadProducts());        // after the product creates, it is load into store using asyncLoadProducts().

      } catch (error) {
            console.log(error);
      }
}

export const asyncUpdateProduct = (id, product) => async (dispatch, setState) => {
      try {
            await axios.patch(`/products/${id}` , product);     //patch : update the product of given id. (replace the updated fields only)
            dispatch(asyncLoadProducts());

      } catch (error) {
            console.log(error);
            
      }
} 

export const asyncDeleteProduct = (id) => async (dispatch, setState) => {
      try {
            await axios.delete(`/products/${id}`);      // delete the product of given id.
            dispatch(asyncLoadProducts());
      } catch (error) {
            console.log(error);
            
      }
}