import { Box, Flex, Heading, Link, Icon } from '@chakra-ui/react'
import { useState } from 'react'
import { HiOutlineMenuAlt3, HiShoppingBag, HiUser } from 'react-icons/hi'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { Menu,MenuButton,MenuList,Button ,MenuItem} from '@chakra-ui/react'
import {IoChevronDown} from  'react-icons/io5'
import { logout } from '../action/UserAction'

const Header = () => {
      

  const dispatch=useDispatch()
  const navigate=useNavigate()
const userLogin=useSelector((state)=>state.userLogin)
const {userInfo}=userLogin

const logouthandler=()=>{

dispatch(logout())
navigate('/')

}
    const [show,setshow]=useState(false)
  return (

    
    <Flex
      as="header"
      justify="space-between"
      align="center"
      wrap="wrap"
      py="6"
      px="6"
      bgColor="gray.800"
      pos="fixed"
      w="100%"
      zIndex="2"
      top="0"
    >
      {/* Logo / Title */}
      <Heading as="h1" color="whiteAlpha.800" letterSpacing="md" fontWeight="bold">
        <Link as={RouterLink} to='/' _hover={{ color: "gray.500", textDecor: "none" }}>
    Chege STORE
        </Link>
      </Heading>




<Box   display={{base:'block',  md:"none", sm:"block"}   }    onClick={()=>setshow(!show)} width={{base:"full",md:'auto'}} >

<Icon as={HiOutlineMenuAlt3} color="white" w="6" h="6"> 





</Icon>



</Box>


      {/* Right Navigation */}
      <Box display={{base:show ? "block":"none",md:"flex"}} 
      
      width={{base:"full" ,md:"auto"}}
      
      mt={{base:"4"}}
      
      alignItems="center">
        <Link
        as={RouterLink}
          to='/cart'
          fontSize="sm"
          bg="gray.800"
          letterSpacing="wide"
          color="whiteAlpha.600"
          fontWeight="bold"
          textTransform="uppercase"
          mr="5"
          display="flex"
          alignItems="center"
          mt={{base:4,md:0}}
          _hover={{ color: 'whiteAlpha.800' }}
        >
          <Icon as={HiShoppingBag} mr="1" /> Cart
        </Link>
             {userInfo?(

<Menu>
<MenuButton as={Button} rightIcon={<IoChevronDown />} _hover={{ textDecor: "none", opacity: "0.7" }}>
  {userInfo.name}
</MenuButton>

<MenuList>
  <MenuItem as={RouterLink} to='/profile'>Profile</MenuItem>
  <MenuItem onClick={logouthandler}>Logout</MenuItem>
</MenuList>
</Menu>



             ):
        <Link
        as={RouterLink}
          to='/login'
          fontSize="sm"
          letterSpacing="wide"
          color="whiteAlpha.600"
          fontWeight="bold"
          textTransform="lowercase"
          display="flex"
          alignItems="center"
          _hover={{ color: 'whiteAlpha.800' }}
        >
          <Icon as={HiUser} mr="1" /> Login
        </Link>}




{/* Admin menu */}


{


  userInfo &&  userInfo.isAdmin &&(



<Menu>


<MenuButton 
ml="2"

fontSize="sm"
fontWeight="semibold"
textTransform="uppercase"


as={Button} _hover={{ textDecor: "none", opacity: "0.7" }}>
  Manage  <Icon as={IoChevronDown}/>
</MenuButton>
<MenuList>
  <MenuItem as={RouterLink} to='/admin/userlist'>All users</MenuItem>
  
  <MenuItem as={RouterLink} to='/admin/productlist'>All products</MenuItem>
  
  <MenuItem as={RouterLink} to='/admin/orderlist'>All orders</MenuItem>
  
</MenuList>
</Menu>









  )






}





      </Box> 
    </Flex>
  )
}

export default Header
