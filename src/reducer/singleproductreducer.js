






import { Product_List_Fail,Product_List_Request,Product_List_Reset,Product_List_Sucess } from "../constants/singleproductconstant";




const singleproductreducer=(state={product:{reviews:[]}},action)=>{


switch(action.type){


case Product_List_Request:

return {...state,loading:true}


case Product_List_Sucess:
    return {loading:false,product:action.payload}
   
    
case Product_List_Fail:
    return {loading:false,error:action.payload}

    case Product_List_Reset:
        return{}

    default:
        return state
};


}



export default singleproductreducer