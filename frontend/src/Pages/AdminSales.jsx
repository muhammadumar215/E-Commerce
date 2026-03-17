import {useState } from "react";
import api from '../Services/api';
import {AiFillCheckCircle} from 'react-icons/ai';
import style from '../style/Sales.module.css';
import AdminNav from './AdminNavBar';

function AdminSales(){
    const[startDate,setStartDate] = useState("");
    const[endDate,setEndDate] = useState("");
    const[totalSales, setSales] = useState("");
    const[totalOrders , setTotalOrders] = useState("");
    const[detailOrders, setDetailOrders] = useState([]);
    const[error,setError] = useState("");


    const getSales = async() => {
        if(!startDate.trim() || !endDate.trim()){
            setError("Please select both start and end dates");
            return;
        }
        setError("");
        try{
            const res = await api.get(`/get-sales?startdate=${startDate}&enddate=${endDate}`);
            if(res.status===200){
                setSales(res.data?.totalSales);
                setTotalOrders(res.data?.totalorders);
                setDetailOrders(res.data?.getOrders);
                console.log(detailOrders);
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
            <AdminNav />
            <h1 className={style.heading}><AiFillCheckCircle size={38} />TOTAL SALES And Orders</h1>
            <div className={style.date}>
            <input className={style.dateInput}
               type="Date"
               value={startDate}
               onChange={(e) => setStartDate(e.target.value)} />
            <input  className={style.dateInput}
               type="Date"
               value={endDate}
               onChange={(e) => setEndDate(e.target.value)} />
            <button onClick={getSales} className={style.dateButton}>Get Sales</button>
            </div>
              {error && <p style={{color:'red', fontFamily:'sans-serif', fontSize:'18px', textAlign:'center'}}>{error}</p>}  

            <div className={style.card}>
            <div className={style.Salescard}>
            <h3>Total sales</h3>
            <p>{totalSales}$</p>
            </div>

            <div className={style.Salescard}>
            <h3>Completed Orders</h3>
            <p>{totalOrders}</p>
            </div>
            </div>

        <div className={style.spanHeading}>
            <span>Customer</span>
            <span>Total</span>
            <span>Status</span>
        </div>
        {detailOrders.map(orders => (
            <div key={orders._id} className={style.orders}>
                <span>{orders.address?.fullname}</span>
                <span>{orders.totalprice}</span>
                <span>{orders.status}</span>
                </div>
        ))
       }
        </div>
    )
}

export default AdminSales;