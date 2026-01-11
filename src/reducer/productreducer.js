



import { Product_List_Request,Product_List_Sucess,Product_List_Fail, Product_DELETE_Request, Product_DELETE_Sucess, 
  Product_DELETE_Fail, Product_DELETE_Reset, Product_CREATE_Request, Product_CREATE_Sucess, Product_CREATE_Fail, 
  Product_CREATE_RESET, 
  Product_UPDATE_Request,
  Product_UPDATE_SUCCESS,
  Product_UPDATE_FAIL,
  Product_UPDATE_RESET,
  PRODUCT_REVIEW_CREATE_REQUEST,
  PRODUCT_REVIEW_CREATE_SUCCESS,
  PRODUCT_REVIEW_CREATE_FAIL,
  PRODUCT_REVIEW_CREATE_RESET} from "../constants/productsconstants";

const productlistreducer=(state={products:[]},action)=>{
   


    switch (action.type) {
        
case Product_List_Request:

return {loading:true,products:[]}

case Product_List_Sucess:
    return {loading:false,products:action.payload};


    case Product_List_Fail:
        return {loading:false,error:action.payload};
    


default:
    return state;

    }
}


export default productlistreducer













export const productdeletereducer=(state={},action)=>{

    switch(action){
    
    case Product_DELETE_Request:
    
    return {loading:true}
    
    case Product_DELETE_Sucess:
    
    return {loading:false,success:true}
    
    case Product_DELETE_Fail:
      return{loading:false,error:action.payload}
    
      
      
      case Product_DELETE_Reset:
        return {}
    
      default:
        return state
    }
    
    }










    

export const productcreatereducer=(state={},action)=>{

  switch(action.type){
  
  case Product_CREATE_Request:
  
  return {loading:true}
  
  case Product_CREATE_Sucess:
  
  return {loading:false,success:true,product:action.payload}
  
  case Product_CREATE_Fail:
    return{loading:false,error:action.payload}
  
  case Product_CREATE_RESET:
    return{}
    default:
      return state
  }
  
  }








  

export const productupdateReducer=(state={product:{}},action)=>{

  switch(action.type){
  
  case Product_UPDATE_Request:
  
  return {loading:true}
  
  case Product_UPDATE_SUCCESS:
  
  return {loading:false,success:true,product:action.payload}
  
  case Product_UPDATE_FAIL:
    return{loading:false,error:action.payload}
  
  case Product_UPDATE_RESET:
    return{}
    default:
      return state
  }
  
  }






  

export const productReview=(state={},action)=>{

  switch(action.type){
  
  case PRODUCT_REVIEW_CREATE_REQUEST:
  
  return {loading:true}
  
  
  case PRODUCT_REVIEW_CREATE_SUCCESS:
  
  return {loading:false,success:true}
  

  
  
  case PRODUCT_REVIEW_CREATE_FAIL:
  
  return {loading:false,error:action.payload}
  
  
  case PRODUCT_REVIEW_CREATE_RESET:
  
  return {}
  
  
  
  
  default:
  
  return state
  
  
  }
  
  
  
  }
  