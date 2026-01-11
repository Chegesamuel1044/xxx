


import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    Heading,
    Box,
    Icon,
    Flex,
    Button,
    
    
  } from '@chakra-ui/react'
import { useEffect } from 'react';

import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {IoCheckmarkCircleSharp,IoCloseCircleSharp,IoPencilSharp,IoTrashBinSharp} from 'react-icons/io5'
import { useDispatch, useSelector } from 'react-redux'
import { Listusers, deleteuser } from './action/UserAction';
import Loader from './components/Loader';
import Message from './components/message';






const Userlistscreen=()=>{

const dispatch=useDispatch();
const navigate=useNavigate()
const userList=useSelector((state)=>state.userList)


const {loading,error,users}=userList


const userLogin=useSelector((state)=>state.userLogin)


const {userInfo}=userLogin


const userdelete=useSelector((state)=>state.userdelete)

const {success}=userdelete
useEffect(()=>{

    if (userInfo && userInfo.isAdmin){

        dispatch(Listusers())
        
    }else{



        navigate('/login')
    }

},[dispatch,navigate,userInfo,success])



const deletehandler=(id)=>{
 
if (window.confirm ("Are you sure ?")){

    dispatch(deleteuser(id))
    console.log("delete")


}


    dispatch(deleteuser(id))
    console.log("delete")
}

return (

    <>
    
    
    <Heading as="h1" fontSize="3xl"  mb="5">
Users


    </Heading>
    
    
    {loading ?(


<Loader/>


 ):  error?(


    <Message type='error'>{error}</Message>
 ):(


<Box bg="white" rounded="lg" shadow="lg" px="5" py="5">


<Table variant="striped" colorScheme='gray' size="sm" >


<Thead>

<Tr>


<Th>ID</Th>

<Th>Name</Th>

<Th>Email</Th>

<Th>Admin</Th>





</Tr>






</Thead>



<Tbody>

{
users.map((user)=>(

<Tr key={user.id}>


<Td>{user.id}</Td>


<Td>{user.name}</Td>

<Td>
    <a href={`mailto : ${user.email}`}>



    {user.email}

    </a>
    </Td>

<Td>
{

user.isAdmin ?(

<Icon

as={IoCheckmarkCircleSharp}
color="green.600"
w="8"
h="8"
/>



):(


<Icon


as={IoCloseCircleSharp}

color="red.600"
w="8"

h="8"

/>


)

}

</Td>


<Td>

<Flex justifyContent="flex-end"  alignItems="center">


<Button 

mr="4"
as={RouterLink}
to={`/admin/user/${user.id}/edit`}
colorScheme='teal'
>

<Icon 
as={IoPencilSharp}
color="white"
size="sm"


/>



</Button>



<Button  mr="4"  colorScheme='red'

onClick={()=>deletehandler(user.id)}





>

<Icon as={IoTrashBinSharp}


color="white"

size="sm"
>




</Icon>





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





export default Userlistscreen
