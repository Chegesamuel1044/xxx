




import { Button,Checkbox, Flex,FormControl,FormLabel,Heading,Input,Link,Spacer } from "@chakra-ui/react";



import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";

import { Formcontainer } from "./components/Formcontainer";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Adminupdateuser,singledetailuserbyid } from "./action/UserAction";
import Loader from "./components/Loader";
import Message from "./components/message";
import { USER_UPDATE_RESET } from "./constants/usersconstants";


const  UsereditScreen=()=>{

const dispatch =useDispatch();

const navigate=useNavigate();


const {id:userId}=useParams();



const [name,setname]=useState("");

const [email,setemail]=useState("");
const [isAdmin,setisAdmin]=useState(false);







const userupdate=useSelector((state)=>state.userupdate)
const {loading:loadingupdate,error:errorupdate,success:successupdate}=userupdate


const singleDetails=useSelector((state)=>state.singleDetails)
const {loading,error,user}=singleDetails
useEffect(()=>{

if(successupdate){

dispatch({type:USER_UPDATE_RESET})
navigate('/admin/userlist')
}
else{


    if( !user || !user.name || user.id !=userId){

dispatch(singledetailuserbyid(userId))

    }
    else{

        setname(user.name)
        setemail(user.email)
        
          setisAdmin(user.isAdmin)
    }

}

},[user,dispatch,userId,successupdate,navigate])


const submithandler=(e)=>{
    e.preventDefault();

dispatch(Adminupdateuser({id:userId,name,email,isAdmin}))


}

return(



<>




<Link as={RouterLink} to="/admin/userlist">

Go back

</Link>


<Flex w="full" alignItems="center"  justifyContent="center" py="6">


<Formcontainer>


<Heading as="h1" mb="8"  fontSize="3xl">
Edit user
</Heading>


{loadingupdate && <Loader/>}


{errorupdate && <Message type="error">{errorupdate}</Message>}


{


    loading ? (

        <Loader/>
    ):


    error?(



<Message type="error">

{error}


</Message>

    ):


(
<form onSubmit={submithandler}>



<FormControl id="name" isRequired>

<FormLabel>


    Name
</FormLabel>

<Input

type="text"

placeholder="enter full name"

value={name}

onChange={(e)=>setname(e.target.value)}





/>







</FormControl>



<Spacer h="3"/>


<FormControl id="email" isRequired>

<FormLabel>


    email Adress
</FormLabel>

<Input

type="text"

placeholder="enter email"

value={email}

onChange={(e)=>setemail(e.target.value)}





/>








</FormControl>
<Spacer h="3"/>



<FormControl>



<FormLabel>

is admin

</FormLabel>

<Checkbox
size="lg"
colorScheme="teal"
checked={isAdmin}
onChange={(e)=>setisAdmin(e.target.checked)}
>

is Admin ?



</Checkbox>



</FormControl>
<Spacer h="3"/>




<Button type="submit"

isLoading={loading}

colorScheme="teal"

mt="4"


>

update


</Button>


</form>










)



}













</Formcontainer>








</Flex>







</>





)


}




export default UsereditScreen