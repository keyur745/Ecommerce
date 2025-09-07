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
                  toast.error('User Not Found!');
            }
      }
      catch(error){
            console.log(error);
      }
}

export const asyncLogoutUser = (user) => async (dispatch, setState) => {
      try {
            localStorage.removeItem('user');
            console.log('user Logged Out');
            
      } catch (error) {
            toast.error(error);     
      }
}


export const asyncLoginUser = (user) => async (dispatch, getState) => {
      try {
           const {data} = await axios.get(`/users?email=${user.email}&password=${user.password}`);
           localStorage.setItem('user',JSON.stringify(data[0]));
            // console.log(data);
           toast.success('User Successfully Loged in!')     ;
      } 
      catch (error) {
            toast.error('User Not Found!')
      }
}


export const asyncRegisterUser = (user) => async (dispatch, getState) => {
      try {
            const res = await axios.post('/users', user)

      } catch (error) {
            toast.error('',error)
      }
}