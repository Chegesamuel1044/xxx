import { Grid, Heading } from "@chakra-ui/react"


// import products from "./product"




import Productcard from "./components/Productcard"
import { useEffect } from "react"
import Listproducts from "./action/productAction"
import { useDispatch, useSelector } from "react-redux"
import Loader from "./components/Loader"
import Message from "./components/message"



const Homescreen=()=>{
    const dispatch=useDispatch()
    const productlist=useSelector((state)=>state.productlist)
    const {products,loading,error}=productlist
    


useEffect(()=>{



dispatch(Listproducts())
  
    // setproducts(response.data)







},[dispatch])
return (

<>

<Heading as="h2" mb="8" fontSize="3xl">

Latest products





</Heading>

{loading?(<Loader/>):error?(<Message type="error">{error}</Message>):(

<Grid templateColumns={{base:"1fr ", md:"1fr 1fr",lg:"1fr 1fr 1fr 1fr"}}   gap="8">
{/* 
{products.map((product)=>  <Productcard key={product.id} product={product}/>)} */}

{Array.isArray(products) && products.map(product => (
  <Productcard key={product.id || product._id} product={product} />
))}

</Grid>)




}



</>



)



}


export default Homescreen