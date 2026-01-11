




import { Button,Flex,FormControl,FormLabel,Heading,Input,Link,Spacer } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



import {Link as RouterLink, useNavigate, useParams} from 'react-router-dom'
import { Product_UPDATE_RESET } from "./constants/productsconstants";
import singleproductlistA from "./action/singleproductAction";
import { Formcontainer } from "./components/Formcontainer";
import Loader from "./components/Loader";
import Message from "./components/message";
import { updateproduct } from "./action/productAction";
import { Product_List_Reset } from "./constants/singleproductconstant";

import axios from "axios";




const Producteditscreen=()=>{


const dispatch=useDispatch()
const navigate=useNavigate()



const {id:productId}=useParams()


const [name,setname]=useState('');
const [price,setprice]=useState('');
const [image,setimage]=useState('');
const [brand,setbrand]=useState('');
const [category,setcategory]=useState('');
const [description,setdescription]=useState('');
const [countInStock,setcountInStock]=useState('');


const singleproductlist=useSelector((state)=>state.singleproductlist);


const {loading,error,product}=singleproductlist


const productupdate=useSelector((state)=>state.productupdate)

const {loading:loadingupdate,error:errorupdate,success:successupdate}=productupdate

const [uploading,setuploading]=useState(false);

useEffect(()=>{

    
if(successupdate){
     dispatch({type:Product_List_Reset})
    dispatch({type:Product_UPDATE_RESET})
    navigate('/admin/productlist')
}

else{

if(!product || product.id !== Number(productId)){

dispatch(singleproductlistA(productId))}

else{

    setname(product.name);
    setprice(product.price);
    setimage(product.image)
    setbrand(product.brand)
    setcategory(product.category)
    setcountInStock(product.countInStock)
    setdescription(product.description)

}

}



},[dispatch,navigate,productId,product,successupdate])




const submithandler=(e)=>{
e.preventDefault()
dispatch(updateproduct({


id:productId,
name,
price,
image,
brand,
category,
description,
countInStock,


}))




}




const uploadfilehandler=async(e)=>{

console.log("i am here in the upload file handler ")

const file=e.target.files[0];
const  formData=new FormData();

formData.append('image',file)
setuploading(true)

try {
    
const config={
headers:{

    'Content-Type':"multipart/form-data"
}


}


const { data } = await axios.post('/api/uploads', formData, config);
setimage(data.image); 

setuploading(false)
} catch (error) {
    console.error(error)
    setuploading(false)
}




}





return (




<>


<Link as={RouterLink} to="/admin/productlist"></Link>





<Flex m="full"  alignItems="center" justifyContent="center" py="5">




<Formcontainer>


<Heading as="h1" mb="8" fontSize="3xl">

    Edit Product
</Heading>




{loadingupdate && <Loader/>}

{errorupdate && <Message type="error">
    
    {errorupdate}
    
    
    </Message>}


{
loading?


(


    <Loader/>
)
:


error ?(

    <Message type="error">


{error}


    </Message>
):(


<form onSubmit={submithandler}>




<FormControl id="name" isRequired>
<FormLabel>
    Name
</FormLabel>
<Input
type="text"
placeholder="enter  name"
value={name}
onChange={(e)=>setname(e.target.value)}

/>




</FormControl>

<Spacer h="3"/>



<FormControl id="price" isRequired>
<FormLabel >
    price
</FormLabel>
<Input
type="number"
placeholder="Enter price"
value={price}
onChange={(e)=>setprice(e.target.value)}

/>




</FormControl>

<Spacer h="3"/>





<FormControl id="image" isRequired>
<FormLabel isRequired>
    image
</FormLabel>
<Input
type="text"
placeholder="Enter image url"
value={image}
onChange={(e)=>setimage(e.target.value)}

/>



<Input type="file"  id="image-file" onChange={uploadfilehandler}/>





</FormControl>


<Spacer h="3"/>






<FormControl id="description" isRequired>
<FormLabel >
    description
</FormLabel>
<Input
type="text"
placeholder="Enter description"
value={description}
onChange={(e)=>setdescription(e.target.value)}

/>





</FormControl>

<Spacer h="3"/>



<FormControl id="brand" isRequired>
<FormLabel >
    brand
</FormLabel>
<Input
type="text"
placeholder="Enter brand"
value={brand}
onChange={(e)=>setbrand(e.target.value)}

/>





</FormControl>


<Spacer h="3"/>



<FormControl id="category" isRequired>
<FormLabel >
    category
</FormLabel>
<Input
type="text"
placeholder="Enter category"
value={category}
onChange={(e)=>setcategory(e.target.value)}

/>





</FormControl>

<Spacer h="3"/>




<FormControl id="countInStock" isRequired>
<FormLabel>Count In Stock</FormLabel>
<Input
  type="number"
  placeholder="Enter count in stock"
  value={countInStock}
  onChange={(e) => setcountInStock(e.target.value)}
/>

</FormControl>



<Spacer h="3"/>


<Button type="submit" 
isLoading={loading} colorScheme="teal" mt="4">update</Button>


</form>










)

}








</Formcontainer>















</Flex>

























</>




















)



};



export default Producteditscreen