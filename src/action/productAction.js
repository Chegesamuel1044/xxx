




import { Product_List_Request,Product_List_Sucess,Product_List_Fail, Product_DELETE_Request, Product_DELETE_Sucess, Product_DELETE_Fail, 
  
  
  Product_CREATE_Request, Product_CREATE_Sucess, Product_CREATE_Fail, Product_UPDATE_Request, Product_UPDATE_SUCCESS, Product_UPDATE_FAIL, PRODUCT_REVIEW_CREATE_REQUEST, PRODUCT_REVIEW_CREATE_SUCCESS, PRODUCT_REVIEW_CREATE_FAIL } from "../constants/productsconstants";


import axios from  'axios'



const Listproducts=()=>async(dispatch)=>{

    


try {
    

dispatch({type:Product_List_Request})

const {data}= await axios.get("/api/products")

dispatch({type:Product_List_Sucess,payload:data})



} catch (err) {
    
    dispatch({type:Product_List_Fail,payload:err.response&&err.response.data.message?err.response.data.message:err.message})
}




}


export default Listproducts










export const deleteproduct = (id) => async (dispatch, getState) => {
    try {
      dispatch({ type: Product_DELETE_Request });
  
      const {
        userLogin: { userInfo },
      } = getState();
  
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
  
      await axios.delete(`/api/products/${id}`, config);
  
      dispatch({ type: Product_DELETE_Sucess });
    } catch (error) {
      dispatch({
        type: Product_DELETE_Fail,
        payload:
          error.response?.data?.message || error.message,
      });
    }
  };









  

  export const Createproduct = () => async (dispatch, getState) => {
    try {
      dispatch({ type: Product_CREATE_Request });
  
      const {
        userLogin: { userInfo },
      } = getState();
  
      const config = {
        headers: {
            
          Authorization: `Bearer ${userInfo.token}`,
          "Content-Type":"application/json",
        },
      };
  
    const{data}= await axios.post(`/api/products/`,{} ,config);
  
      dispatch({ type: Product_CREATE_Sucess,payload:data});
    } catch (error) {
      dispatch({
        type: Product_CREATE_Fail,
        payload:
          error.response?.data?.message || error.message,
      });
    }
  };



  
  
export const updateproduct = (product)=> async (dispatch, getState) => {
  try {
    dispatch({ type: Product_UPDATE_Request });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
          
        Authorization: `Bearer ${userInfo.token}`,
        "Content-Type":"application/json",
      },
    };
  

   const{data}= await axios.put(`/api/products/${product.id}`,product ,config);

    dispatch({ type: Product_UPDATE_SUCCESS,payload:data});
  } catch (error) {
    dispatch({
      type: Product_UPDATE_FAIL,
      payload:
        error.response?.data?.message || error.message,
    });
  }
};
















export const createproducReview=(productId,review)=>async(dispatch,getState)=>{


  try {
    
  dispatch({type:PRODUCT_REVIEW_CREATE_REQUEST})
  
  const {userLogin:{userInfo}}=getState()
  
  
  const config={
  
    headers:{
  
      Authorization:`Bearer ${userInfo.token}`,
      "Content-Type":"application/json"
    },
  
  };
  
  
  const {data}=await axios.post(`/api/products/${productId}/reviews`,review,config)
  
  dispatch({type:PRODUCT_REVIEW_CREATE_SUCCESS,payload:data})
  
  
  } catch (error) {
    
  
  
    dispatch({type:PRODUCT_REVIEW_CREATE_FAIL,payload:error.response.data.message||error.message})
  }
  
  
  
  }