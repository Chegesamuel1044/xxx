
import { cartaddAction, cart_remove } from "./action/cartAction";
import {
  Link as RouterLink,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { IoTrashBinSharp } from "react-icons/io5";
import {
  Box,
  Flex,
  Grid,
  Heading,
  Image,
  Select,
  Text,
  Button,
  Link,
} from "@chakra-ui/react";
import Message from "./components/message";

const CartScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id: productId } = useParams();
  const [searchParams] = useSearchParams();
  const qty = Number(searchParams.get("qty") || 1);

  // If there's a productId in the URL, add/update that item in cart
  useEffect(() => {
    if (productId) {
      dispatch(cartaddAction(productId, qty));
    }
  }, [dispatch, productId, qty]);

  // Remove handler
  const remove_from_cart = (id) => {
    dispatch(cart_remove(id));
  };

  // Checkout navigation
  const checkouthandle = () => {
    navigate("/login?redirect=/shipping");
  };

  // Grab cart items from Redux state
  const cart= useSelector((state) => state.cart);
  const {cartItems}=cart
  return (



<Grid>



<Box>


<Heading    mb="8">


shopping cart

</Heading>




<Flex>


{

cartItems.length===0?

<Message>


Your cart is empty .{' '}<Link as={RouterLink}to="/">


Go back


</Link>



</Message>:(


<Grid templateColumns=" 4fr 2fr" gap="10" w="full">



<Flex direction="column">


{cartItems.map(item=>(

<Grid templateColumns="4fr 2fr" gap="10" w="full">


 {/* ─── Left Column: List of Cart Items ─── */}
 <Flex direction="column" gap={4}>
      
              <Grid
                key={item.product}
                alignItems="center"
                size="100%"
                justifyContent="space-between"
                borderBottom="1px "
                borderColor="gray.200"
               
                py="4"
                px="2"
                rounded="lg"
                _hover={{ bgColor: "gray.50" }}
                templateColumns="1fr 4fr 2fr 2fr 2fr"
              >
                {/* Product Image */}
                <Image
                  src={item.image}
                  alt={item.name}
                  borderRadius="lg"
                  height="14"
                  width="14"
                  objectFit="cover"
                />


{/* Product Name */}
<Text fontWeight="semibold" fontSize="lg">
                  <Link as={RouterLink} to={`/product/${item.product}`}>
                    {item.name}
                  </Link>
                </Text>
               
  {/* Product Price */}
  <Text fontWeight="semibold" fontsize="">ksh {item.price}</Text>

 {/* Quantity Selector */}
 <Select
  value={item.qty}
  onChange={(e) =>
    dispatch(cartaddAction(item.product, +(e.target.value)))
  }
  width="20"
>
  {[...Array(item.countInStock).keys()].map((i) => (
    <option key={i + 1} value={i + 1}>
      {i + 1}
    </option>
  ))}
</Select>



{/* 
 <Select value={item.qty} onChange={(e) =>
  dispatch(cartaddAction(item.product,+(e.target.value)))
} width="20">

                {[...Array(item.countInStock).keys()].map((i) => (
                  <option key={i + 1} >{i+1}</option>
                ))}
              </Select>
 */}


{/* Remove Button */}
<Button
  type="button"
  colorScheme="red"
  onClick={() => remove_from_cart(item.product)}
>
  <IoTrashBinSharp />
</Button>










               
              </Grid>
            
          </Flex>






</Grid>






)





)}

















</Flex>







{/* second column */}




<Flex direction="column" 



bgColor="gray.200"

rounded="md"
padding="5"
height="48"
justifyContent="space-between"






>

<Flex direction="column">

<Heading as="h2" fontSize="xl" mb="2">

subtotal({cartItems.reduce((acc,currval)=>acc+currval.qty,0)})
</Heading>


<Text fontWeight="bold" fontSize="2xl" color="blue.600">



<p> ksh{cartItems.reduce((acc, currval) => acc + currval.qty * currval.price, 0)}</p>








</Text>



<Button type="button"  disabled={cartItems.length===0} size="lg" colorScheme="teal" bgColor="gray.800"  onClick={checkouthandle}>


proceed to checkout


</Button>


</Flex>













</Flex>




</Grid>


)
}








</Flex>





















</Box>













</Grid>













    
    
  );
};

export default CartScreen;

// import { cartaddAction, cart_remove } from "./action/cartAction";
// import { Link, Link as RouterLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useEffect } from "react";
// import { IoTrashBinSharp } from "react-icons/io5";
// import { Box, Flex, Grid, Heading, Image, Select, Text, Button } from "@chakra-ui/react";
// import Message from "./components/message";


// const CartScreen = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { id: productId } = useParams();
//   const [searchParams] = useSearchParams();
//   let qty = Number(searchParams.get("qty") || 1); // Convert qty to number

//   useEffect(() => {
//     if (productId) {
//       dispatch(cartaddAction(productId, qty));
//     }
//   }, [dispatch, productId, qty]);

//   const remove_from_cart = (id) => {
//     dispatch(cart_remove(id));
//   };

//   const checkouthandle = () => {
//     navigate('/login?redirect=/shipping')
// ;

//   };

//   const cart = useSelector((state) => state.cart);
//   const cartitems = cart.cartitems || [];


  
//   return (















    
//     <Grid>
//       <Box>
//         <Heading mb="8">Shopping Cart</Heading>
//       </Box>

//       <Flex >
//         {cartitems.length === 0 ? (
//           <Message>
//           Your cart is empty.{' '}
//           <Link as={RouterLink} to="/">
//             Go back
//           </Link>
//         </Message>
        
//         ) : (
//           <Grid templateColumns="4fr 2fr" gap={10} w="full">
//             <Flex direction="column">

//             {cartitems.map((item) => (
//               <Grid
//                 key={item.product}
//               size="100%"
//                 alignItems="center"
//                 justifyContent="space-between"
//                 borderBottom="1px solid"
//                 borderColor="gray.200"
//                 py="4"
//                 px='2'
//                 rounded="lg"
//                 _hover={{ bgColor: "gray.50" }}
//                 templateColumns="1fr 4fr 2fr 2fr 2fr"
//               >
//                 {/* Product Image */}
//                 <Image src={item.image} alt={item.name} borderRadius="lg" height="14" width="14" objectFit="cover" />

//                 {/* Product Name */}
//                 <Text fontWeight="semibold" fontSize="lg">
//                 <Link as={RouterLink} to={`/product/${item.product}`}>{item.name}</Link>
//                 </Text>

//                 {/* Product Price */}
//                 <Text fontWeight="semibold">ksh{item.price}</Text>

//                 {/* Quantity Selector */}
//                 <Select
//                   value={item.qty}
//                   onChange={(e) => dispatch(cartaddAction(item.product, Number(e.target.value)))} width="20"
//                 >
//                   {[...Array(item.countInStock).keys()].map((i) => (
//                     <option key={i+ 1} value={i + 1}>
//                       {i + 1}
//                     </option>
//                   ))}
//                 </Select>

//                 {/* Remove Button */}
//                 <Button type="button"  colorScheme="red" onClick={() => remove_from_cart(item.product)}>
//                   <IoTrashBinSharp />
//                 </Button>





//                    {/* decond column */}

//         <Flex direction="column" border="1px" borderWidth="2" borderColor="gray.200" rounded="md" padding="5" height="48" justifyContent="space-between">


 
                 
// <Flex direction="column">

// <Heading as="h2" fontSize="2xl" mb="2">
// subtotal


// </Heading>





// </Flex>


//         </Flex>
//               </Grid>
//             ))}

//             </Flex>
           
//           </Grid>
//         )}

        
//       </Flex>
       

//     </Grid>
//   );
// };


// export default CartScreen