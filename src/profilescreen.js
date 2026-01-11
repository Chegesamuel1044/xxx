




import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Message from "./components/message";
import { Button, Flex, FormControl, FormLabel, Grid, Heading, Input, Spacer } from "@chakra-ui/react";



import { Formcontainer } from "./components/Formcontainer";
import { getuserdetails, userupdateprofile } from "./action/UserAction";
import { orderprofileAction} from "./action/orderAction";
import { USER_UPDATEPROFILE_RESET } from "./constants/usersconstants";

import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    
  } from '@chakra-ui/react'
import Loader from "./components/Loader";


import {IoWarning} from 'react-icons/io5'

    const ProfileScreen = () => {
        const dispatch = useDispatch();
        const navigate = useNavigate();
    
        const userDetails = useSelector((state) => state.userDetails);
        const { loading, error, user } = userDetails;
        const userLogin = useSelector((state) => state.userLogin);
        const {userInfo}=userLogin
     

        const [name, setName] = useState("");
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [confirmPassword, setConfirmPassword] = useState("");
        const [message, setMessage] = useState(null);
    
       const updateprofile=useSelector((state)=>state.updateprofile)
       const {success}=updateprofile


       const orderprofile=useSelector((state)=>state.orderprofile)

      const {loading:loadingorders,error:errororders,orders}=orderprofile


    
    

        useEffect(() => {
            if (!userInfo) {
                navigate("/login");
             } else {
                if (!user.name) {
                    dispatch(getuserdetails());
                    dispatch(orderprofileAction())
                    if(success){


                        dispatch({type:USER_UPDATEPROFILE_RESET})
                    }    } else { 
                   setName(user.name );
                setEmail(user.email );
               }
           }
         }, [userInfo,dispatch, navigate, user]);



const submitHandler=(e)=>{
e.preventDefault()
if(password!==confirmPassword){



    setMessage("password do not match")
}else{


// dispatch upadate profidle
dispatch(userupdateprofile({id:user.id,name,email,password}))
}



}
        return(

<Grid  templateColumns={{sm:'1fr',md:"1fr 1fr"}} py="5" gap="10">


<Flex w="full" alignItems="center" justifyContent="center" py="5">
            <Formcontainer>
                <Heading as="h1" mb="8" fontSize="3xl">
                    User Profile
                </Heading>

                {message && <Message type="error">{message}</Message>}
                {error && <Message type="error">{error}</Message>}
                {success && <Message type="success">profileupdated</Message>}
                

                <form onSubmit={submitHandler}>
                    
                        <FormControl id="name">
                            <FormLabel htmlFor="name">Name</FormLabel>
                            <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" />
                        </FormControl>
                        

                        <Spacer h="3"/>
                        <FormControl id="email">
                            <FormLabel htmlFor="email">Email Address</FormLabel>
                            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" />
                        </FormControl>
                        <Spacer h="3"/>

                        <FormControl id="password">
                            <FormLabel htmlFor="newpass">New Password</FormLabel>
                            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter new password" />
                        </FormControl>
                        <Spacer h="3"/>
                        <FormControl id="confirmPassword">
                            <FormLabel htmlFor="confirm pass">Confirm Password</FormLabel>
                            <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" />
                        </FormControl>


                        <Button type="submit" colorScheme="teal" mt="4" isLoading={loading}>
                        Update Profile
                    </Button>
                        
                    


                    
                </form>
            </Formcontainer>


           

        
        </Flex>

    
{/* SECOND Column   orders */}



<Flex direction="column">


<Heading mb="2" as="h2">

my orders



</Heading>

{loadingorders ? <Loader/>

:errororders?

<Message type="error">



{errororders}




</Message>:(




  <Table variant='striped'>
    
    <Thead>
      <Tr>
        <Th>Id</Th>
        <Th>Date</Th>
        <Th>Total</Th>
        <Th>paid</Th>
        <Th>Delivered</Th>
      </Tr>
    </Thead>
    <Tbody>
        {orders.map(order=>(


<Tr key={order.id}>
        <Td>{order.id}</Td>
        <Td>{ new Date(order.createdAt).toDateString()}</Td>
        <Td>{ order.totalPrice}</Td>
        <Td>{ order.isPaid ? new Date(order.paidAt).toDateString():<IoWarning color="red"/>}</Td>

        
<Td>
{order.isDelivered && order.deliveredAt ? (
  new Date(order.deliveredAt).toLocaleDateString()
) : (
  <IoWarning color="red" />
)}


</Td>
      </Tr>



        ))}
      
    </Tbody>
    
      
  </Table>







)






}




</Flex>




</Grid>




        )

    }



    export default ProfileScreen