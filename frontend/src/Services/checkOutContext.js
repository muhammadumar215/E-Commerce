import { createContext,useContext,useEffect,useState } from "react";
import api from "./api";
import { AuthContext } from "./AuthContext";

export const CheckOutContext = createContext();

export const CheckOutProvider = ({children}) => {
    const[cart,setCart] = useState({products: []});
    const[address,setAddressGuard] = useState(null);
    const [paymentMethod,setPaymentMethodGuard] = useState(null);
    const {authReady} = useContext(AuthContext);
    useEffect ( () => {
        const fetchCart = async () => {
            if(!authReady) return;
            try{
                const res = await api.get('/cart');
                setCart(res.data || {products:[]})
            }
            catch(err){
                console.log(err);
            }
        }
        fetchCart();
    },[]);


    return(
        <CheckOutContext.Provider value={{cart,setCart,address,setAddressGuard,paymentMethod,setPaymentMethodGuard}}>
            {children}
        </CheckOutContext.Provider>
    )
};