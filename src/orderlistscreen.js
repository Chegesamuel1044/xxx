


import { Box,Button,Flex,Heading,Icon,Table,Tbody,Td,Th,Thead,Tr } from "@chakra-ui/react"


import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate,Link as RouterLink } from "react-router-dom"
import { ListOrders } from "./action/orderAction"
import Loader from "./components/Loader"
import Message from "./components/message"
import { IoCheckmarkCircleSharp, IoCloseCircleSharp } from "react-icons/io5"






const OrderListscreen=()=>{



const dispatch=useDispatch()

const navigate=useNavigate()



const orderlist=useSelector((state)=>state.orderlist)

const {loading,error,orders}=orderlist



const userLogin=useSelector((state)=>state.userLogin)

const {userInfo}=userLogin
console.log(orders)

useEffect(()=>{



    if(userInfo && userInfo.isAdmin){

        dispatch(ListOrders())
    }else{


        navigate('/login')
    }



},[dispatch,userInfo,navigate])





return (




    <>
    
    
    
    
    
    
    
    
    <Heading as="h1" fontSize="3xl" mb="5" py="4px">
    
    Orders
    
    </Heading>
    
    
    
    
    
    

    
    
    
    
    
    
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
    <Th>User</Th>
    <Th>Date</Th>
    <Th>Total Price</Th>
    <Th>paid</Th>
    <Th>Delivered</Th>
   
    
    
    
    
    
    
    
    
    
    
    </Tr>
    
    
    
    
    
    </Thead>
    
    
    
    
    <Tbody>
    
    {Array.isArray(orders) && orders.map((order) =>(
    
    
    <Tr key={order.id}>
    
    <Td>{order.id}</Td>
    <Td>{order.user && order.user.name}</Td>
    <Td>{order.createdAt.substring(0, 10)}</Td>
    <Td>ksh{order.totalPrice}</Td>
    <Td>{order.isPaid ?(

        order.paidAt.substring(0,10)
    ):(


<Icon  as={IoCloseCircleSharp} color='red.600' w="5" h="8"/>

    )
    
}
    
    
    </Td>
    <Td>
  {order.isDelivered ? (
 order.deliveredAt.substring(0,10)
  ) : (
    <Icon as={IoCloseCircleSharp} color="red.600" h={5} w={8} />
  )}

    
    
    
    
    </Td>
    
    <Td>
      <Flex justifyContent="flex-end" alignItems="center">
        <Button
          mr="4"
          as={RouterLink}
          to={`/order/${order.id}`}
          
          colorScheme="teal"
        >
          Details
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



export default OrderListscreen