

import {Box,Button,Flex,Heading,Icon,Table,Tbody,Td,Th,Thead,Tr} from '@chakra-ui/react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'





import {Link as RouterLink, useNavigate} from 'react-router-dom'
import Listproducts, {  Createproduct, deleteproduct } from './action/productAction'
import { IoAdd, IoPencilSharp, IoTrashBinSharp } from 'react-icons/io5'
import Loader from './components/Loader'
import Message from './components/message'
import { Product_CREATE_RESET, Product_DELETE_Reset } from './constants/productsconstants'






const ProductListscreen=()=>{


const dispatch=useDispatch()

const navigate=useNavigate()



const productlist=useSelector((state)=>state.productlist)

const {loading,error,products}=productlist


const userLogin=useSelector((state)=>state.userLogin)

const {userInfo}=userLogin

const productdelete=useSelector((state)=>state.productdelete)
const {success}=productdelete
const productcreate=useSelector((state)=>state.productcreate)



const {loading:loadingcreate,error:errorcreate,product:createdproduct,success:successcreate}=productcreate
useEffect(()=>{
dispatch({type:Product_CREATE_RESET})

if(!userInfo.isAdmin){


navigate('/login')


}

if(successcreate){

navigate(`/admin/product/${createdproduct.id}/edit`)

}
else{


    dispatch(Listproducts())

}
}
,[dispatch,navigate,userInfo,success,successcreate,createdproduct])


const deletehandler=(id)=>{


    if(window.confirm("are you sure?")){

        dispatch(deleteproduct(id))
    }

    
}













const createproductHandler=()=>{


dispatch(Createproduct())

}



return (




<>




<Flex mb="5" alignItems="center"  justifyContent="space-between"  >



<Heading as="h1" fontSize="3xl" mb="5" py="4px">

Product

</Heading>



<Button onClick={createproductHandler} colorScheme='teal'>


<Icon as={IoAdd} mr="2" fontSize="xl" fontWeight="bold" />

createproduct





</Button>



</Flex>






{

loading ?(

<Loader/>



):

error ?(


<Message>{error}</Message>


):(



<Box bgColor="white" rounded="lg" shadow="lg" px="5" py="6">



<Table variant="striped" colorScheme='gray'  size="sm">


<Thead>


<Tr>


<Th>ID</Th>
<Th>Name</Th>
<Th>Price</Th>
<Th>Category</Th>
<Th>Brand</Th>










</Tr>





</Thead>




<Tbody>

{Array.isArray(products) && products.map((product) =>(


<Tr key={product.id}>

<Td>{product.id}</Td>
<Td>{product.name}</Td>
<Td>{product.price}</Td>
<Td>{product.category}</Td>
<Td>{product.brand}</Td>


<Td>
<Flex justifyContent="flex-end" alignItems="center">


<Button
mr="4"
as={RouterLink}
to={`/admin/product/${product.id}/edit`}
colorScheme='teal'


>
<Icon as={IoPencilSharp} color="white"  size="sm"/>







</Button>






<Button mr="4"   colorScheme='red'
onClick={()=>deletehandler(product.id)}


>

<Icon as={IoTrashBinSharp} color="white" size="sm"/>





</Button>



</Flex>



</Td>






</Tr>



))}









</Tbody>













</Table>








</Box>




)



}























</>

















)


}




export default ProductListscreen