
import axios from 'axios'




import { Product_List_Request,Product_List_Sucess,Product_List_Fail } from "../constants/singleproductconstant";






const singleproductlistA=(id)=>async(dispatch)=>{


try {
    dispatch({type:Product_List_Request})
        
    const {data}= await axios.get(`/api/products/${id}`);
    
    dispatch({type:Product_List_Sucess,payload:data})


    console.log("API Response Data:", data); 
    
} catch (err) {
    dispatch({type:Product_List_Fail,payload:err.response&&err.response.data.message?err.response.data.message:err.message})
    
}


}


export default singleproductlistA



    
    
