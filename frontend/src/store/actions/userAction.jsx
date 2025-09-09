import axios from "../../api/axiosconfig";
import { toast } from "react-toastify"; 
import { loaduser } from "../Reducer/UserSlice";


export const asyncCurrentuser = () => async (dispatch, setState) => {
      try{
            const currentUser =  JSON.parse(localStorage.getItem('user'));

            if(currentUser) {
                  dispatch(loaduser(currentUser));
            }
            else {
                  toast.error('Log in Now');
            }
      }
      catch(error){
            console.log(error);
      }
}

export const asyncLogoutUser = (user) => async (dispatch, setState) => {
      try {
            localStorage.removeItem('user');
            dispatch(removeuser());
            toast.success('User Logged out Successfully!');
      } 
      catch (error) {
            toast.error(error);     
      }
}


export const asyncLoginUser = (user) => async (dispatch, getState) => {
      try {
           const {data} = await axios.get(`/users?email=${user.email}&password=${user.password}`);
           localStorage.setItem('user',JSON.stringify(data[0]));
           
           toast.success(" User Logged in Successfully!");
      } 
      catch (error) {
            console.log(error);
      }
}


export const asyncRegisterUser = (user) => async (dispatch, getState) => {
      try {
            const res = await axios.post('/users', user)

      } catch (error) {
            toast.error('',error)
      }
}


export const asyncUpdateUser = (id, user) => async ( dispatch, getState) => {
      try {
            const {data} = await axios.patch('/users/' + id, user);
            localStorage.setItem('user',JSON.stringify(data));
            dispatch(asyncCurrentuser());
            
            toast.success('User Updated Successfully!');
      } 
      catch (error) {
            console.log(error);
            
      }
}

export const asyncDeleteProduct = (id) => async (dispatch, getState) => {
      try{
            await axios.delete('/users/' + id);
            dispatch(asyncLogoutUser());
            toast.success('User Deleted Successfully!');
      }
      catch(error){
            console.log(error);
      }
}