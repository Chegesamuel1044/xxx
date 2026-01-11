



import axios from 'axios'



import { ORDER_CREATE_REQUEST,ORDER_CREATE_SUCCESS,ORDER_CREATE_FAIL, ORDER_DETAILS_REQUEST, ORDER_DETAILS_SUCCESS, ORDER_DETAILS_FAIL, ORDER_PAY_REQUEST, ORDER_PAY_SUCCESS, ORDER_PAY_FAIL, ORDER_PROFILEORDER_REQUEST, ORDER_PROFILEORDER_SUCCESS, ORDER_PROFILEORDER_FAIL, ORDER_LIST_REQUEST, ORDER_LIST_SUCCESS, ORDER_LIST_FAIL, ORDER_DELIVER_REQUEST, ORDER_DELIVER_SUCCESS, ORDER_DELIVER_FAIL } from '../constants/ordercontsants'






export const createorder =(order)=>async(dispatch,getState)=>{



try {
    
    dispatch({type:ORDER_CREATE_REQUEST})


    const {userLogin:{userInfo}}=getState()
    
    
    const config={
    
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo.token}`
          }
          
    
    }
    
    const {data}=await axios.post('/api/orders',order,config)
    
    
    dispatch({type:ORDER_CREATE_SUCCESS,payload:data})
    


} catch (err) {

    dispatch({type:ORDER_CREATE_FAIL,payload:err.response&&err.response.data.message?err.response.data.message:err.message})

    
}










}

















export const getOrderDetails = (id) => async (dispatch, getState) => {
    try {
      dispatch({ type: ORDER_DETAILS_REQUEST });
  
      const { userLogin: { userInfo } } = getState();
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
  
      const { data } = await axios.get(`/api/orders/${id}`, config);
  
      dispatch({ type: ORDER_DETAILS_SUCCESS, payload: data });
  
    } catch (error) {
      dispatch({
        type: ORDER_DETAILS_FAIL,  // Corrected: ORDER_LIST_FAIL was wrong
        payload: error.response?.data?.message || error.message,
      });
    }
  };








  

export const payOrder=(orderId,paymentResult)=>async(dispatch,getState)=>{


  try {
      
  
  
  dispatch({type:ORDER_PAY_REQUEST})
  
  const { userLogin: { userInfo } } = getState();
  
      const config = {
          headers: {
            
              "Content-Type": "application/json",
              Authorization: `Bearer ${userInfo.token}`,
          }
      };
  
  
      const {data}=await axios.put(`/api/orders/${orderId}/pay`,paymentResult,config)
      
  
      dispatch({type:ORDER_PAY_SUCCESS,payload:data})
  } catch (error) {
      dispatch({
          type: ORDER_PAY_FAIL,
          payload: error.response?.data?.message || error.message,})
      
  }
      
  }
  








  

export const orderprofileAction=()=>async(dispatch,getState)=>{


  try {
      
  
  
      dispatch({type:ORDER_PROFILEORDER_REQUEST})
  
      const{userLogin:{userInfo}}=getState()
      const config={
      
      headers:{
      
          
          Authorization:`Bearer ${userInfo.token}`
      
      }
      
      }
  
      const {data}= await axios.get('/api/orders/myorders',config)
      
  dispatch({type:ORDER_PROFILEORDER_SUCCESS,payload:data})
      
  
  
  } catch (error) {
      dispatch({
          type:ORDER_PROFILEORDER_FAIL,
          payload: error.response?.data?.message || error.message,})
  }
  
  
  }





  

export const ListOrders = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDER_LIST_REQUEST });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.get('/api/orders', config);

    dispatch({ type: ORDER_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: ORDER_LIST_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};








export const deliverorder = (order) => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDER_DELIVER_REQUEST });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        
        Authorization: `Bearer ${userInfo.token}`,
        "Content-Type":'Application/json'
      },
    };

    const { data } = await axios.put(`/api/orders/${order.id}/deliver`,order, config);

    dispatch({ type: ORDER_DELIVER_SUCCESS, payload: data });

    
  } catch (error) {
    dispatch({
      type: ORDER_DELIVER_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};