import { useEffect, useState } from "react";
import api from "../Services/api";
import NavBar from "./NavBar";
import {AiFillCheckCircle} from 'react-icons/ai';
import style from '../style/Orderhistory.module.css';
import { Link } from "react-router-dom";

function OrderHistory(){
    const[orders,setOrders] = useState([]);
    const[error,setError]=useState("");

    useEffect ( () => {
        HandleAllOrders();
    },[]);

    const HandleAllOrders = async () => {
        try{
            const res = await api.get('/get-order-history');
            if(res.status===200){
                setOrders(res.data?.getOrders);
                return;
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
        <NavBar />
        <h1 className={style.heading}><AiFillCheckCircle size={38}/>Your Orders</h1>
        <div className={style.orderHeading}>
            <span>Customer</span>
            <span>Total</span>
            <span>Order Status</span>
            <span>Payment Status</span>
            <span>Action</span>
        </div>
        { orders && orders.length > 0? (orders.map(item => (
            <div key={item._id} className={style.orderdetail}>
                <span>{item?.address?.fullname}</span>
                <span>{item?.totalprice}</span>
                <span>{item?.orderStatus}</span>
                <span>{item?.paymentStatus}</span>
                <Link to={`/singleorderdetail/${item._id}`}>
                <span>view</span>
                </Link>
            
            </div>
        ))) 
        : (<p style={{color:'red', fontFamily:'sans-serif', fontSize:"20px", textAlign:'center'}}>You Place No Order</p>)}
        </div>
    )
}

export default OrderHistory;