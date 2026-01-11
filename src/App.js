
import { Flex } from '@chakra-ui/react';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Homescreen from './Homescreen';
import { BrowserRouter,Routes,Route}   from 'react-router-dom'
import Productscreen from './ProductScreen';
import Cartscreen from './cartscreen';
import Loginscreen from './Loginscreen';
import RegisterScreen from './RegisterScreen';
import ProfileScreen from './profilescreen';
import ShippingScreen from './shippingscreen';
import { PaymentMethodScreen } from './paymentmethod';
import { Placeholderscreen } from './PlaceorderScreen';
import OrderScreen from './orderScreen';
import Userlistscreen from './UserListScreen';
import UsereditScreen from './UsereditScreen';
import ProductListscreen from './productlistscreen';
import Producteditscreen from './productedit.screen';
import OrderListscreen from './orderlistscreen';

function App() {
  return (
    
    
<BrowserRouter>



<Header/>
<Flex as="main" mt="72px" direction="column"

minH="xl"  py="6"  px="6"
bgColor="gray.200"

>


<Routes>

<Route path="/" element={<Homescreen/>}/>
{/* url param is a variable */}
<Route path="/product/:id" element={<Productscreen/>}/>
<Route  path='/cart/:id' element={<Cartscreen/>}/>
<Route  path='/cart' element={<Cartscreen/>}/>
<Route  path='/login' element={<Loginscreen/>}/>
<Route   path='/register'  element={<RegisterScreen/>}   />
<Route      path="/profile"   element={<ProfileScreen/>}               />
<Route      path="/shipping"   element={<ShippingScreen/>}               />

<Route      path="/payment"   element={<PaymentMethodScreen/>}               />
<Route      path="/placeholder"   element={<Placeholderscreen/>}               />
<Route      path='/order/:id'   element={<OrderScreen/>}               />

<Route      path='/admin/userlist'   element={<Userlistscreen/>}               />
<Route      path='/admin/user/:id/edit'   element={<UsereditScreen/>}               />

<Route   path='/admin/productlist'   element={<ProductListscreen/>}  />
<Route   path='/admin/product/:id/edit'   element={<Producteditscreen/>}  />
<Route   path='/admin/orderlist'   element={<OrderListscreen/>}  />
</Routes>




</Flex>
<Footer/>






</BrowserRouter>



    
  );
}

export default App;
