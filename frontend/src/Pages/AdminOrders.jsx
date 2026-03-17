import {useEffect, useState } from "react";
import api from '../Services/api';
import { Link } from "react-router-dom";
import AdminNavBar from "./AdminNavBar";
import style from '../style/AdminOrders.module.css';
import {AiFillCheckCircle} from 'react-icons/ai';
function AdminCustomerOrders(){
    const [allorders,setAllOrdrers] = useState([]);

    useEffect( () => {
        getAllOrders();
    },[]);

    const getAllOrders = async () => {
        try{
            const res = await api.get("/getallorder");
            setAllOrdrers(res?.data?.getorder); 
        }
        catch(err){
            console.log(err);
        }
    }
    return(
        <div>
            <AdminNavBar />
            {allorders && allorders.length > 0 ? (
                <>
            <h1 className={style.heading}><AiFillCheckCircle size={60}/> Customer Orders</h1>
            <div className={style.headerRow}>
                <span>Customer</span>
                <span>Total</span>
                <span>Order Status</span>
                <span>Payment Status</span>
                <span>Action</span>
            </div>
            {allorders.map( (orders) => (
                <div key={orders._id} className={style.customerorder}>
                    <span>{orders.address.fullname}</span>
                    <span>{orders.totalprice}</span>
                    <span>{orders.orderStatus}</span>
                    <span>{orders.paymentStatus}</span>
                    <Link to={`/adminsingleorderdetail/${orders._id}`}>
                    <span style={{display:"block", textAlign:"center"}}>view</span>
                      </Link>
                </div>
              ))}
              </> 
              )
            : (<p style={{textAlign: "center", fontSize: "20px", color: "red"}}>No, order Available</p>)}
            
           
        </div>
    )
}

export default AdminCustomerOrders;