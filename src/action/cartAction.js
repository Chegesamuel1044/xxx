import axios from 'axios'




import { cart_add_item,CART_PAYMENT_METHOD,cart_remove_item,CART_SAVE_SHIPPING_ADDRESS } from "../constants/cartconstants";


export const cartaddAction=(id,qty)=>async(dispatch,getState)=>{


const {data}=await axios.get(`/api/products/${id}`)



dispatch({

type:cart_add_item,
payload:{
product:data.id,
name:data.name,
price:data.price,
image:data.image,
countInstock:data.countInstock,
qty,


},

});


localStorage.setItem('cartItems',JSON.stringify(getState().cart.cartItems))



}


export const cart_remove=(id)=>(dispatch,getState)=>{


dispatch({type:cart_remove_item,payload:id})



localStorage.setItem('cartItems',JSON.stringify(getState().cart.cartItems))





}



export const ShippingAddress = (data) => async (dispatch) => {
  dispatch({ type: CART_SAVE_SHIPPING_ADDRESS, payload: data });

  localStorage.setItem("shippingAddress", JSON.stringify(data));
};







export const paymentmethod = (data) => async (dispatch) => {
    dispatch({ type: CART_PAYMENT_METHOD, payload: data });
  
    localStorage.setItem("paymentMethod", JSON.stringify(data));
  };
  