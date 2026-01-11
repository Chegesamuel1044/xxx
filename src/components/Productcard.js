import { Box, Flex, Heading, Image, Link, Text } from "@chakra-ui/react"
import Rating from "./Rating"

import { Link as RouterLink } from "react-router-dom"


const productcard=({product})=>{








return (



<Link
key={product.id}
as={RouterLink}
to={`/product/${product.id}`}

_hover={{textDecor:"none"}}

>


<Box bgColor="white" _hover={{shadow:"md"}} borderRadius="lg">



 <Image src={product.image} alt={product.name} height="100px" minH="480" w="180" objectFit="cover"/>
 




<Flex py="5"  px="4" direction="column"  justifyContent="space-between">


<Heading as="h4" fontSize="lg" mb="3" >



{product.name}




</Heading>



<Flex alignItems="center" justifyContent="space-between">



<Rating value={product.rating}/>

<Text fontSize="2xl" fontWeight="bold" color="blue.600">


ksh{product.price}


</Text>


</Flex>

</Flex>



</Box>




</Link>



)





}





export default productcard