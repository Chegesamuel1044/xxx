import {  Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import Rating from "./components/Rating";
import {
  Button,
  Flex,
  Grid,
  Heading,
  Image,
  Text,
  Box,
  Select,
  FormControl,
  FormLabel,
  Textarea,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import singleproductlistA from "./action/singleproductAction";
import Message from "./components/message";
import Loader from "./components/Loader";
import {  cartaddAction } from "./action/cartAction";
import { createproducReview } from "./action/productAction";

const Productscreen = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const singleproductlist = useSelector((state) => state.singleproductlist);
  const { product, loading, error } = singleproductlist;


const userLogin=useSelector((state)=>state.userLogin)

const {userInfo}=userLogin

const productReviewCreate=useSelector((state)=>state.productReviewCreate)

const {success:successproductreview,error:errrorproductReview}=productReviewCreate

const [qty,setqty]=useState(1)
const[rating,setRating]=useState(0)
const [comment,setcomment]=useState("")
const navigate=useNavigate()


const  addTocarthandler=()=>{

  dispatch(cartaddAction(id,qty))
navigate(`/cart/${id}?qty=${qty}`)


}






  useEffect(() => {


if(successproductreview){


alert("Review submitted")
setRating(0)
setcomment("")

}




    dispatch(singleproductlistA(id));
  }, [id, dispatch,successproductreview]);





const submitReviewhandler=(e)=>{

e.preventDefault()

dispatch(createproducReview(id,{rating,comment}))

}



  return (
    <>
    
      <Flex mb="5">
        <Button colorScheme="gray" as={RouterLink} to="/">
          Go back
        </Button>
      </Flex>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message type="error">{error}</Message>
      ) : (

        <>
        <Grid templateColumns={{ base: "1fr", md: "2fr 3fr 2fr" }} gap={10}>
          {/* Column 1: Product Image */}
          <Image
            src={product.image}
            alt={product.name}
            borderRadius="md"
            boxSize="100%"
            objectFit="cover"
          />

          {/* Column 2: Product Info */}
          <Flex direction="column" gap={4}>
            <Heading as="h6" fontSize="base" color="gray.500">
              {product.brand}
            </Heading>
            <Heading as="h2" fontSize="4xl" mb="2">
              {product.name}
            </Heading>
          
            <Rating value={product.rating} text={`${product.numReviews} reviews`} />

            
            <Heading as="h5" mb="5" fontWeight="bold" fontSize="4xl" color="teal.600">
            ksh  {product.price}
            </Heading>
            <Text>{product.description}</Text>
          </Flex>

          {/* Column 3: Purchase Info */}
      

<Flex   direction="column">



<Flex justifyContent="space-between" py={2}>
              <Text>Price:</Text>
              <Text fontWeight="bold">Ksh {product.price}</Text>
            </Flex>

            <Flex justifyContent="space-between" py={2}>
              <Text>Status:</Text>
              <Text fontWeight="bold">
                {product.countInStock > 0 ? "In stock" : "Not available"}
              </Text>
            



                <Flex>




                <Text>Qty</Text> 
              <Select value={qty} onChange={(e) => setqty(Number(e.target.value))}>
                {[...Array(product.countInStock).keys()].map((i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </Select>








                </Flex>


            </Flex>
            
            <Button

            onClick={addTocarthandler}
              mt={4}
              colorScheme="teal"
              my="2"
              textTransform="uppercase"
              letterSpacing="wide"
              width="full"
              bgColor="gray.800"
              
              isDisabled={product.countInStock === 0}
              _
            >
              Add to cart
            </Button>

         







  
</Flex>

         



          
        </Grid>




        {/* Review form */}









    <Box p="10" bg='white' rounded="md" mt="10" borderColor="gray.300">




<Heading as="h3" size="lg" mb="6">



Write a review

</Heading>
{  product.reviews?.length === 0 && (
  <Message>No reviews</Message>
)}

{  product.reviews?.length !== 0 && (
  <Box p="4" rounded="md" mb="1" mt="5">



{ product.reviews?.map((review)=>(

<Flex direction="column"  key={review.id}>


<Flex justifyContent="space-between">


<Text fontSize="lg">

<strong>{review.name}</strong>

</Text>

<Rating value={review.rating}/>
</Flex>

<Text mt="2">{review.comment}</Text>

</Flex>






))






}




</Box>


)    }






{  errrorproductReview  && <Message type="error">{errrorproductReview}</Message>}















{userInfo ?  (


<form  onSubmit={submitReviewhandler}>




<FormControl id="rating" mb="3">

<FormLabel>Rating</FormLabel>

<Select placeholder="select Option" value={rating} onChange={(e)=>setRating(e.target.value)} >


<option value="1">1-poor</option>
<option value="2">2-okay</option>
<option value="3">3-Good</option>
<option value="4">4-very Good</option>
<option value="5">5-excellent</option>




</Select>



</FormControl>

<FormControl id="comment" mb="3">

<FormLabel>

comment


</FormLabel>



<Textarea value={comment} onChange={(e)=>setcomment(e.target.value)}>





</Textarea>

</FormControl>


<Button colorScheme="teal" type="submit">


post Review




</Button>


</form>


)    :


(<Message>please login to write a review</Message>)



}




    </Box>



        </>
      )}
    </>
  );
};

export default Productscreen;
