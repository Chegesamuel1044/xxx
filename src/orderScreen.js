




import {useParams} from  'react-router-dom'
import {useDispatch,useSelector} from 'react-redux'
import { useEffect } from 'react';
import { deliverorder, getOrderDetails, payOrder } from './action/orderAction';
import Loader from './components/Loader';
import Message from './components/message';
import { PayPalScriptProvider,PayPalButtons } from "@paypal/react-paypal-js";



import { Flex, Grid, Text,Box,Heading,Image,Link,Select, Button } from '@chakra-ui/react';
import { ORDER_DELIVER_RESET, ORDER_PAY_RESET } from './constants/ordercontsants';

const OrderScreen=()=>{




const dispatch=useDispatch();


const {id:orderId}=useParams()
const orderpay=useSelector((state)=>state.orderpay)
const {loading:loadingpay,success:succespay}=orderpay
const orderDeliver=useSelector((state)=>state.orderDeliver)

const {loading:loadingdeliver,success:successdeliver}=orderDeliver


const userLogin=useSelector((state)=>state.userLogin);
const {userInfo}=userLogin;

const orderdetails=useSelector((state)=>state.orderdetails)

const {order={},loading,error}=orderdetails;
const itemsPrice = !loading && order && Array.isArray(order.orderItems)
  ? order.orderItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  : 0;

// if (loading){

// order.itemsPrice=orderItems.reduce((acc,currval)=>acc+currval.price*currval.qty,0);



// }






useEffect(()=>{
    dispatch({type:ORDER_PAY_RESET})
    dispatch({type:ORDER_DELIVER_RESET})
if (!order || succespay){
    dispatch({type:ORDER_PAY_RESET})

    dispatch(getOrderDetails(orderId))

}
    
dispatch(getOrderDetails(orderId))

},[dispatch,orderId,succespay,successdeliver])


const succespayhandler=(paymentResult)=>{


    dispatch(payOrder(orderId,paymentResult))


}

const shippingAddress =
  order.shippingAddress && typeof order.shippingAddress === 'string'
    ? JSON.parse(order.shippingAddress)
    : order.shippingAddress || {};







const deliveredhandler=()=>{


dispatch(deliverorder(order))


}

    

    return loading? (

<Loader/>
 ):error ?(


    <Message type='error'>{error}</Message>
 )
:(


<>


<Flex w="full" direction="column"   py="5">
        
        


<Grid templateColumns="3fr 2fr" gap="20" >
      
       


         <Flex direction="column">

        {/* Shipping Details */}

        <Box mb={6} borderBottom="1px"  py="6" borderColor="gray.300">
        <Heading as="h2"  siz mb={3} fontSize="2xl" fontWeight="semibold">
            shipping
          </Heading>

        
          <Text>

          Name:  <strong>{order.user?.name}</strong>

          
    
        

          </Text>



          <Text>

Email: {''} <strong>
    
<a href={`mailto:${order.User?.email}`}>{order.user?.email}</a>


    </strong>




</Text>


<Text>
{/* 

<Text>

  <strong>Address:</strong>{' '}
  {order.shippingAddress?.address}, {order.shippingAddress?.city},{' '}
  {order.shippingAddress?.postalCode}, {order.shippingAddress?.country}
</Text>

 */}

<Text>
  <strong>Address:</strong> {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}
</Text>


</Text>

<Text>


{order.isDelivered ?(

<Message type='success'>

Delivered on {order.deliveredAt}
</Message>
)

:(

    <Message type='warning'>


Not delivered
    </Message>
)


}

</Text>


          </Box>
              {/* payment method */}
        

              <Heading as="h2"  siz mb={3} fontSize="2xl" fontWeight="semibold">
            Payment method
          </Heading>

           <Box borderBottom="1px" py="6" borderColor="gray.300">

                 <Heading as="h2" mb="3" fontSize="2xl" fontWeight="semibold">


                 </Heading>


<Text>


<strong>Method:</strong>
{order?.paymentMethod?.toUpperCase() || ''}










</Text>


<Text>



{order.isPaid   ?(

    <Message type='success'>paid on {new Date(order.paidAt).toDateString()}</Message>
):(



    <Message type='warning'>

Not paid


    </Message>
)



}

</Text>
                 
        


        </Box>



{/*order  items */}




<Box borderBottom="1px" py="6"  borderColor="gray.300">



<Heading as="h2" mb="3" fontSize="2xl" fontWeight="semibold">


ordertItems



</Heading>

</Box>

{order?.OrderItems?.length === 0 ?(


<Message>


    No order
</Message>

):


(

<Box py="2">



{Array.isArray(order.orderItems) && order.orderItems.map((item,idx)=>


<Flex  key={idx} alignItems="center" justifyContent="space-between">



<Flex py="2" alignItems="center">


<Image    src={item.image}   alt={item.name}   w="12"  h="12"  objectFit="cover" mr="6"/>


<Link fontWeight="bold" fontSize="xl"  >




{item.name}


</Link>


</Flex>



<Text fontSize="lg"  fontWeight="semibold">


{item.qty} * ksh{item.price}=ksh {item.qty * item.price}





</Text>

</Flex>


)}





</Box>





)



}






        
        

    
        </Flex>



{/* column 2 */}




<Flex   direction="column" bgColor="white" justifyContent="space-between"  py="8"


px="8"   shadow="md" rounded="lg"  borderColor="gray.300"

>

<Box>


<Heading mb="5" as="h2" fontSize="3xl" fontWeight="bold">


order summary




</Heading>


{/* items price */}


<Flex    borderBottom="1px"  py="2" borderColor="gray.200" alignItems="center"

justifyContent="space-between"   



>


    <Text   fontSize="xl">

items

    </Text>

<Text>ksh {itemsPrice}</Text>


</Flex>


{/* shipping price */}



<Flex borderBottom="1px" borderColor="gray.200"  alignItems="center" justifyContent="space-between" >

    <Text>shipping</Text>
    <Text>ksh{order.shippingPrice}</Text>



</Flex>



{/* taxprice */}



<Flex borderBottom="1px"

py="2"
borderColor="gray.200"
alignItems="center"
justifyContent="space-between"
>

<Text fontSize="xl">Tax</Text>


<Text fontWeight="bold" fontSize="xl">

    ksh {order.taxPrice}
</Text>



</Flex>

{/* Total price */}


<Flex borderBottom="1px" py="2" borderColor="gray.200"

alignItems="center"
justifyContent="space-between"


>


<Text fontSize="xl">Total</Text>

<Text fontWeight="bold" fontSize="xl">


    ksh{order.totalPrice}
</Text>


</Flex>













</Box>











{!order.isPaid && !loadingpay && (
            <Box mt={4}>
              <PayPalScriptProvider options={{ clientId: "Adqe2-HkXXrNyqjQFC5687wqyeKZD_wPvd1iiwr48O3dxS9XlTZrqV_a7TTLpsIIYpBRsOVwZwpRjRbX" }}>
                <PayPalButtons
                  style={{ layout: "horizontal" }}
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      purchase_units: [
                        {
                          amount: {
                            value: (order.totalPrice ),  // Ensure two decimal places
                          },
                        },
                      ],
                    });
                  }}
                  onApprove={(data, actions) => {
                    return actions.order.capture().then((details) => {
                      const PaymentResult = {
                        id: details.id,
                        status: details.status,
                        update_time: details.update_time,
                        email_address: details.payer.email_address,
                      };
                      succespayhandler(PaymentResult);
                    });
                  }}
                />
              </PayPalScriptProvider>
            </Box>
          )} 



{/* order deliver button */}



{loadingdeliver &&  <Loader/> }


{userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered &&(


<Button type="button" colorScheme='teal' onClick={deliveredhandler}>


Mark as delivered



</Button>




)}


</Flex>

    </Grid>
  


    </Flex>




</>





)








}





export default OrderScreen