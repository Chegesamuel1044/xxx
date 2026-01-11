






import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Link as RouterLink, useNavigate } from "react-router-dom";
// import {createOrder} from './action/orderAction'
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Image,
  List,
  ListItem,
  Stack,
  Text,
  Grid,
  VStack,
} from "@chakra-ui/react";
import { Checkout } from "./components/checkout";
import Message from "./components/message";
import { createorder } from "./action/orderAction";
import { useElementScroll } from "framer-motion";


export const Placeholderscreen = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const cartItems = cart.cartItems || [];
  

  const ordercreate=useSelector((state)=>state.ordercreate)
const {order,success,error}=ordercreate



const dispatch=useDispatch()

// const ordercreate=useSelector((state)=>state.ordercreate)


// const{order,success}=ordercreate;

cart.itemsPrice = cart.cartItems.reduce((acc, currval) => acc + currval.price * currval.qty, 0);

cart.shippingPrice = cart.itemsPrice > 5000 ? 5000 : 0;

cart.taxPrice = (28 * cart.itemsPrice) / 100;

cart.totalPrice = cart.itemsPrice + cart.shippingPrice + cart.taxPrice;





const placeOrderHandler=()=>{


// 
console.log(cart.cartItems);

dispatch(createorder({orderItems: cart.cartItems.map((item) => ({
    name: item.name,
    qty: item.qty,
    image: item.image,
    price: item.price,
    product: item.product, // ensure this is the product ID
  })),

shippingAddress:cart.shippingAddress,

paymentMethod:cart.paymentMethod,
itemsPrice:cart.itemsPrice,
shippingPrice:cart.shippingPrice,

taxPrice:cart.taxPrice,

totalPrice:cart.totalPrice



}))

}
console.log("Order Success:", success);
console.log("Order:", order);
useEffect(() => {
    if (success ) {
        console.log('Effect ran:', { success, order });
        navigate(`/order/${order?.id || order?._id}`);

    }
  }, [success, order, navigate]);
  




  return (

    <Flex w="full" direction="column"   py="5">
        
        <Checkout step1 step2 step3 step4 />


<Grid templateColumns="3fr 2fr" gap="20" >
      
       


         <Flex direction="column">

        {/* Shipping Details */}

        <Box mb={6} borderBottom="1px"  py="6" borderColor="gray.300">
        <Heading as="h2"  siz mb={3} fontSize="2xl" fontWeight="semibold">
            shipping
          </Heading>

        
          <Text>

          <strong>Address: </strong>
                
                {cart.shippingAddress.address }
           {cart.shippingAddress.city },
           {cart.shippingAddress.postalCode},
           {cart.shippingAddress.country},
          
    
        

          </Text>
          </Box>
              {/* payment method */}
        


           <Box borderBottom="1px" py="6" borderColor="gray.300">

                 <Heading as="h2" mb="3" fontSize="2xl" fontWeight="semibold">


                 </Heading>


<Text>


<strong>Method:</strong>
{cart.paymentMethod.toUpperCase()}









</Text>

                 
        


        </Box>



{/*order  items */}




<Box borderBottom="1px" py="6"  borderColor="gray.300">



<Heading as="h2" mb="3" fontSize="2xl" fontWeight="semibold">


ordertItems



</Heading>

</Box>

{cart.cartItems.length===0?(


<Message>


    your cart is empty
</Message>

):


(

<Box py="2">



{cart.cartItems.map((item,idx)=>


<Flex  key={idx} alignItems="center" justifyContent="space-between">



<Flex py="2" alignItems="center">


<Image    src={item.image}   alt={item.name}   w="12"  h="12"  objectFit="cover" mr="6"/>


<Link fontWeight="bold" fontSize="xl" as={RouterLink} to={`/products/${item.product}`}  >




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

<Text>ksh {cart.itemsPrice}</Text>


</Flex>


{/* shipping price */}



<Flex borderBottom="1px" borderColor="gray.200"  alignItems="center" justifyContent="space-between" >

    <Text>shipping</Text>
    <Text>ksh{cart.shippingPrice}</Text>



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

    ksh {cart.taxPrice}
</Text>



</Flex>

{/* Total price */}


<Flex borderBottom="1px" py="2" borderColor="gray.200"

alignItems="center"
justifyContent="space-between"


>


<Text fontSize="xl">Total</Text>

<Text fontWeight="bold" fontSize="xl">


    ksh{cart.totalPrice}
</Text>


</Flex>










</Box>



<Button

size="lg"
textTransform="uppercase"
colorScheme="yellow"
type="Button"
w="full"
onClick={placeOrderHandler}

disabled={cart.cartItems===0}
>

placeorder


</Button  >






</Flex>

    </Grid>
  


    </Flex>
  );
}