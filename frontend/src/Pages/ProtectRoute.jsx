import { Navigate } from "react-router-dom";
import { getAccessToken } from "../Services/token";
import { useContext } from "react";
import {AuthContext} from '../Services/AuthContext';

function ProtectRoute({children}){
    const accessToken = getAccessToken();
    const {authReady} = useContext(AuthContext);
    if(!authReady) return <div>Loading.......</div>; 
    if(!accessToken){
       return <Navigate to="/login" replace/>;
    }
    return children;
}

export default ProtectRoute;