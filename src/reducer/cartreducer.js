
import { cart_add_item,cart_remove_item,CART_PAYMENT_METHOD,CART_SAVE_SHIPPING_ADDRESS } from "../constants/cartconstants";


export const cartReducer=(state={cartItems:[]},action)=>{

    switch(action.type){
        

            case cart_add_item:
                const item=action.payload;
                // (product:id)
                const existitem=state.cartItems.find((i)=>i.product===item.product);
            
            if (existitem){
            
                return {...state,cartItems:state.cartItems.map((i)=>i.product===existitem.product?item:i)}
            }
            
            else{
            
                return {...state,cartItems:[...state.cartItems,item]}
            }















case cart_remove_item:
    return {
...state,cartItems:state.cartItems.filter((i)=>i.product!==action.payload)

    };

  
    case CART_SAVE_SHIPPING_ADDRESS:

    return {...state,shippingAddress:action.payload}


    case CART_PAYMENT_METHOD:

    return {...state,paymentMethod:action.payload}




    default:
        return state


    }




}
