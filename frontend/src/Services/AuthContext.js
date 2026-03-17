import api from "./api";
import { createContext,useState,useEffect } from "react";
import {SetAccessToken,getAccessToken } from "./token";

export const AuthContext = createContext();

export const  AuthProvider = ({children}) => {
    const[authReady,setAuthReady] = useState(false);
    useEffect(() => {
        if(getAccessToken()){
            return setAuthReady(true);
        };

        const initAuth = async () => {
        try{
            const res = await api.post('/refresh-token');
            SetAccessToken(res.data?.accessToken);
        }
      catch(err){
        console.log("User not login");
      }
      finally{
        setAuthReady(true);
      }
    };
    initAuth();
  },[]);

    return(
        <AuthContext.Provider value={{authReady}}>
            {children}
        </AuthContext.Provider>
    )
} 

