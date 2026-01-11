import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { paymentmethod } from "./action/cartAction";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Heading,
  Radio,
  RadioGroup,
  Spacer,
  Stack,
} from "@chakra-ui/react";
import { Checkout } from "./components/checkout";
import { Formcontainer } from "./components/Formcontainer";


export const PaymentMethodScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress, PaymentMethod } = cart;

  const [paymentMethodRadio, setPaymentMethodRadio] = useState(PaymentMethod || "PayPal");

  useEffect(() => {
    if (!shippingAddress) {
      navigate("/shipping");
    }
  }, [navigate, shippingAddress]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(paymentmethod(paymentMethodRadio));
    navigate("/placeholder"); // Change "/placeholder" to your actual next route.
  };

  return (
    <Flex w="full" alignItems="center" justifyContent="center" py="5">
      <Formcontainer>
        <Heading as="h1" mb="6" fontSize="3xl" >
          Payment Method
        </Heading>
        <Checkout step1 step2 step3 />

        <form onSubmit={submitHandler}>
          <FormControl as="fieldset" mb="4">
            <FormLabel as="legend">Select Payment Method</FormLabel>
            <RadioGroup value={paymentMethodRadio} onChange={setPaymentMethodRadio}>
              <HStack space="24px">
                <Radio value="PayPal">PayPal or credit/Debit card</Radio>
                
           
                
              </HStack>
            </RadioGroup>
          </FormControl>
<Spacer h="3"/>
          <Button type="submit" colorScheme="teal" width="full" mt="4">
            Continue
          </Button>
        </form>
      </Formcontainer>
    </Flex>
  );
};
