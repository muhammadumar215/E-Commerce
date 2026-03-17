import {useContext } from "react";
import { CheckOutContext } from "../Services/checkOutContext";
import { Navigate } from "react-router-dom";

function AddressRouteGuard({children}){
    const {cart} = useContext(CheckOutContext);
    if(cart.products.length === 0){
       return <Navigate to='/home' replace />
    }
    return children;
}

export default AddressRouteGuard;

  