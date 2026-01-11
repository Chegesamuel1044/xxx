



import axios from 'axios'


import { User_Login_Request,User_Login_success,User_Login_fail,User_Logout, USER_DETAILS_REQUEST, USER_DETAILS_FAIL, USER_UPDATEPROFILE_REQUEST, USER_UPDATEPROFILE_SUCESS, USER_UPDATEPROFILE_FAIL, USER_DETAILS_SUCCESS, USER_DETAILS_Reset, USER_UPDATEPROFILE_RESET, USER_LIST_REQUEST, USER_LIST_SUCESS, USER_LIST_FAIL, USER_LIST_RESET, USER_DELETE_REQUEST, USER_DELETE_SUCESS, USER_DELETE_FAIL, USER_UPDATE_REQUEST, USER_UPDATE_SUCCESS, USER_UPDATE_FAIL, singleUSER_DETAILS_REQUEST, singleUSER_DETAILS_SUCESS, singleUSER_DETAILS_FAIL } from '../constants/usersconstants'



import { USER_REGISTER_SUCCESS,USER_REGISTER_REQUEST,USER_REGISTER_FAIL } from "../constants/usersconstants";
import { ORDER_PROFILEORDER_RESET } from '../constants/ordercontsants';


export const login=(email,password)=>async(dispatch)=>{


try {
    
dispatch({type:User_Login_Request})
const config={

    headers:{

'Content-Type':'application/json'

    }
}

const {data}=await axios.post('/api/user/login',{email,password},config)

dispatch({type:User_Login_success,payload:data})


localStorage.setItem('userInfo',JSON.stringify(data))

} catch (err) {
    dispatch({type:User_Login_fail,payload: err.response?.data?.message || err.message})



}}



export const logout=()=>async(dispatch)=>{


localStorage.removeItem("userInfo")

dispatch({type:User_Logout})
dispatch({type:USER_DETAILS_Reset})
dispatch({type:ORDER_PROFILEORDER_RESET})
dispatch({type:USER_UPDATEPROFILE_RESET})
dispatch({type:USER_LIST_RESET})


}







export const register = (name, email, password) => async (dispatch) => {
    try {
      dispatch({ type: USER_REGISTER_REQUEST }); // Fix: Dispatch correct request action
  
      const config = {
        headers: { "Content-Type": "application/json" },
      };
  
      const { data } = await axios.post(
        "/api/user/",
        { name, email, password }, // Fix: Include 'name' in request body
        config // Fix: Pass 'config' as a separate argument
      );
  
      dispatch({ type: USER_REGISTER_SUCCESS, payload: data });
  
      // Auto-login the user after registration
      dispatch({ type: User_Login_success, payload: data });
  
      // Save user info to localStorage
      localStorage.setItem("userInfo", JSON.stringify(data));
    } catch (error) {
      dispatch({ 
        type: USER_REGISTER_FAIL, 
        payload: error.response?.data?.message || error.message 
      });
    }
  };










  

export const getuserdetails=()=>async(dispatch,getState)=>{

  try {
    
  
    dispatch({type:USER_DETAILS_REQUEST})
    // TWO LEVEL DESTRUCTURING
  const{userLogin:{userInfo}}=getState()
  
  
  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}` // Fix
    }
  };
  
  const {data}=await axios.get('/api/user/profile',config)
  
  dispatch({type:USER_DETAILS_SUCCESS,payload:data})
  
  } catch (error) {
    
  dispatch({ 
    type: USER_DETAILS_FAIL, 
    payload: error.response?.data?.message || error.message 
  })
  }
  
  
  }
  
  


  

export const userupdateprofile = (userData) => async (dispatch, getState) => {
  try {
    dispatch({ type: USER_UPDATEPROFILE_REQUEST });

    const { userLogin: { userInfo } } = getState();

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userInfo.token}`
      }
    };

    const { data } = await axios.put('/api/user/profile', userData, config);

    dispatch({ type: USER_UPDATEPROFILE_SUCESS, payload: data });
  dispatch({type:User_Login_success,payload:data})
  } catch (error) {
    dispatch({ 
      type: USER_UPDATEPROFILE_FAIL, 
      payload: error.response?.data?.message || error.message 
    });
  }
};












export const Listusers=()=>async(dispatch,getState)=>{

  try {
    
  dispatch({type:USER_LIST_REQUEST});
  
  const {userLogin:{userInfo}}=getState()
  const config={
    headers:{
      Authorization:`Bearer ${userInfo.token}`
    }
  }
    const {data}=await axios.get('/api/user',config)
  
    dispatch({type:USER_LIST_SUCESS,payload:data})
  
  } catch (error) {
    dispatch({ 
      type: USER_LIST_FAIL, 
      payload: error.response?.data?.message || error.message
  }
    )
  
  }
  
  
  
  
  }










  

export const deleteuser=(id)=>async(dispatch,getState)=>{

  try {
    
  dispatch({type:USER_DELETE_REQUEST});
  
  const {userLogin:{userInfo}}=getState()
  const config={
    headers:{
      Authorization:`Bearer ${userInfo.token}`
    }
  }
    await axios.delete(`/api/user/${id}`,config)
  
    dispatch({type:USER_DELETE_SUCESS})
  
  } catch (error) {
    dispatch({ 
      type: USER_DELETE_FAIL, 
      payload: error.response?.data?.message || error.message
  }
    )
  
  }
  
  
  
  
  }










  
  

export const Adminupdateuser=(user)=>async(dispatch,getState)=>{

  try {
    
  dispatch({type:USER_UPDATE_REQUEST});
  
  const {userLogin:{userInfo}}=getState()
  const config={
    headers:{
      "Content-Type": "application/json",
      Authorization:`Bearer ${userInfo.token}`
    }
  }
   const {data}= await axios.put(`/api/user/${user.id}`,user,config)
  
    dispatch({type:USER_UPDATE_SUCCESS,payload:data})
  
  } catch (error) {
    dispatch({ 
      type: USER_UPDATE_FAIL, 
      payload: error.response?.data?.message || error.message
  }
    )
  
  }
  
  
  
  
  }












  

  export const singledetailuserbyid= (id)=>async(dispatch,getState)=>{


    try {
      
    
      dispatch({type:singleUSER_DETAILS_REQUEST})
          const {userLogin:{userInfo}}=getState()
          
          
          const config={
          
          
           headers:{
          
          
            Authorization:`Bearer ${userInfo.token}`
          
           }
          
           }
          
           const {data}= await axios.get(`/api/user/${id}`,config)
          
          
          dispatch  ({type:singleUSER_DETAILS_SUCESS,payload:data})
    
    
    
    
    } catch (error) {
    
    
      dispatch({type:singleUSER_DETAILS_FAIL,payload: error.response?.data?.message || error.message})
    
    }
    
      
    
    
    
    
    
      }
    