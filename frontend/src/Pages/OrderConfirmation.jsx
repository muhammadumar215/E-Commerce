import { useEffect, useState } from "react";
import api from '../Services/api';
import {AiFillCheckCircle} from 'react-icons/ai'
import NavBar from './NavBar';
import style from '../style/OrderConfirmation.module.css';
import { useNavigate,useLocation } from "react-router-dom";
function OrderConfirmation(){
    const[order,setorder] = useState(null);
    const[error,setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const orderId = location.state?.orderId;
    useEffect( () => {
        handleOrder();
    },[orderId]);
    const handleOrder = async () => {
        try{
            const res = await api.get(`/orderdetail/${orderId}`);
            if(res.status === 200){
                setorder(res.data);
            }
            else{
                setError(res.data?.Message);
            }
        }
        catch(err){
            console.log(err);
            setError(err.response?.data?.Message);            
        }
    }
    return(
        <div>
            <NavBar /> {order && (
            <div className={style.OrderConfimaionContainer}>
            <h1>Order Confirmation</h1>
            <h2><AiFillCheckCircle size={50} />Thank You For Your Purchase</h2>
            
            <div className={style.orderHeader}>
                <span>Products</span>
                <span>Qty</span>
                <span>Price</span>
            </div>
            {order && order?.populateorder?.products?.map( (item) => (
                <div key={item._id} className={style.orderRow}>
                    <span>{item.title}</span>
                    <span>{item.quantity}</span>
                    <span>{item.price}</span>
                </div>
            ))}
            <h3>Total {order?.populateorder?.totalprice}</h3>
            <h3>Shipping Address</h3>
            <p>{order?.populateorder?.address?.fullname}</p>
            <p>{order?.populateorder?.address?.streetAddress}</p> 
            <button onClick={() => navigate('/home')}>Continue Shopping</button>
             </div> )}
            {error && <h3 style={{textAlign: "center", color:"red", fontFamily:"sans-serif"}}>{error} </h3>};
        </div>
    )
}

export default OrderConfirmation;

// WHY you did NOT see double for GET requests?
// Because GET requests don’t change anything.
// Only POST creates data.
// That’s why duplicate orders happen.