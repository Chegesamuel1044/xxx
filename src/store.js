

import { combineReducers, applyMiddleware,legacy_createStore as createStore } from 'redux';
import {thunk} from 'redux-thunk'; // Remove unnecessary brackets
import { composeWithDevTools } from '@redux-devtools/extension';

import productlistreducer, { productReview, productcreatereducer, productdeletereducer, productupdateReducer } from './reducer/productreducer';
import singleproductreducer from './reducer/singleproductreducer';

import { UserRegister, getuserlist, singleDetailuserbyid, updateprofile, userLoginReducer, userdeleteReducer, userdetails, userupdateReducer } from './reducer/UserReducer';
import { cartReducer } from './reducer/cartreducer';
import { orderDeliverReducer, ordercreateReducer, orderdetails, orderlistreducer, orderpay, orderprofile } from './reducer/orderreducer';
const reducer=combineReducers({
    productlist:productlistreducer,
    singleproductlist:singleproductreducer,
    cart:cartReducer,
    userLogin:userLoginReducer,
    userRegister:UserRegister,
    userDetails:userdetails,
    updateprofile:updateprofile,
    ordercreate:ordercreateReducer,
    orderdetails:orderdetails,
    orderpay:orderpay,
    orderprofile:orderprofile,
    userList:getuserlist,
    userdelete:userdeleteReducer,
    userupdate:userupdateReducer,
    singleDetails:singleDetailuserbyid,
    productdelete:productdeletereducer,
    productcreate:productcreatereducer,
    productupdate:productupdateReducer,
    orderlist:orderlistreducer,
    orderDeliver:orderDeliverReducer,
    productReviewCreate:productReview


})

// / Retrieve cart items from local storage
const cartitemsfromstorage = localStorage.getItem('cartItems') 
    ? JSON.parse(localStorage.getItem('cartItems')) 
    : [];



const userinfofromstorage=localStorage.getItem('userInfo')?JSON.parse(localStorage.getItem('userInfo')) :null;



const shippingAddressfromstorage = localStorage.getItem('shippingAddress') 
? JSON.parse(localStorage.getItem('shippingAddress')) 
: {};



const paymentMethodfromstorage = localStorage.getItem('paymentMethod') 
? JSON.parse(localStorage.getItem('paymentMethod'))  
: "paypal";

const initialState={

    cart: { cartItems: cartitemsfromstorage,shippingAddress:shippingAddressfromstorage,paymentMethod:paymentMethodfromstorage},
    userLogin:{userInfo:userinfofromstorage}
}
// Middleware
const middlewares = [thunk];
// Create store
const store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(...middlewares))
);

export default store;
