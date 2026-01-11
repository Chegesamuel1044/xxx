




import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"; // Added useSelector
import { Link, Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom"; // Changed useParams to useSearchParams

import { Button, Flex, FormControl, FormLabel, Heading, Input, Text } from "@chakra-ui/react";
import { login } from "./action/UserAction";
import Message from "./components/message";
import { Formcontainer } from "./components/Formcontainer";

const Loginscreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
let [searchParams] = useSearchParams();
let redirect = searchParams.get("redirect") || "/";


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    

    const userLogin = useSelector((state) => state.userLogin);
    const { loading, error, userInfo } = userLogin;

    useEffect(() => {
        if (userInfo ) {
            
            navigate(redirect);
        
        }
    }, [userInfo,navigate, redirect]);

    const submitHandler = (e) => {
        e.preventDefault(); 
        dispatch(login(email, password)); 
    };

    return (
        <Flex w="full" alignItems="center" justifyContent="center" py="5">
            <Formcontainer>
                <Heading as="h1" mb="8" fontSize="3xl">
                    Login
                </Heading>

                {error && <Message type="error">{error}</Message>}

                <form onSubmit={submitHandler}>
                    <FormControl id="email" mb="4">
                        <FormLabel htmlFor="email">Email Address</FormLabel>
                        <Input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="username@domain.com"
                        />
                    </FormControl>

                    <FormControl id="password" mb="4">
                        <FormLabel htmlFor="password">Password</FormLabel>
                        <Input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="**********"
                        />
                    </FormControl>

                    <Button 
                        type="submit" 
                        colorScheme="teal" 
                        mt="4" 
                        isLoading={loading}
                    >
                        Login
                    </Button>

                    <Flex pt="4">
                        
                        <Text fontWeight="semibold">
  New customer?{" "}
  <Link as={RouterLink} to="/register" color="teal.500">
    Click here to register
  </Link>
</Text>
                    </Flex>
                </form>
            </Formcontainer>
        </Flex>
    );
};


export default Loginscreen