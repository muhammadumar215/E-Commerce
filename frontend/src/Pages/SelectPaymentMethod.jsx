import {useNavigate} from 'react-router-dom';
import style from '../style/PaymentMethod.module.css';
import { FaMoneyBillWave, FaCreditCard } from "react-icons/fa";
import { FaLock, FaShieldAlt, FaHeadset } from "react-icons/fa";
import api from '../Services/api';
import { useState } from 'react';


function SelectPaymentMethod(){
    const navigate = useNavigate();
    const[error,setError] = useState("");

    const HandleCOD = async () => {
         try{
            const PaymentMethod = "COD";
            const res = await api.post('/placeorder',{PaymentMethod});
            if(res.status===200){
                const orderId = res.data?.orderId
                navigate('/orderconfirmation', {state: {orderId: orderId}})
            }
        }
        catch(err){
            setError(err.response?.data?.Message);
        }
    }

    const HandleCard = async () => {
        try{
            const PaymentMethod = "CARD";
            const res = await api.post('/placeorder',{PaymentMethod});
            if(res.status===200){
                const orderId = res.data?.orderId
                navigate('/stripecheckout', {state: {orderId: orderId}})
            }
        }
        catch(err){
            setError(err.response?.data?.Message);
        }
    }
    
    return(
        <div className={style.paymentContainer}>
            <h1>Payment Method</h1>
            <h2>Paying With</h2>
                        
        <div className={style.paymentOptions}>
        <div className={style.paymentCash}>
            <FaMoneyBillWave style={{ color: 'gold'}}  size={80} />
            <h1>CASH ON DELIVERY</h1>
            <p>Pay with cash upon delivery</p>
            <button onClick={HandleCOD}>CASH ON DELIVERY</button>
               </div>

        <div className={style.paymentCard}>
            <FaCreditCard style={{ color: "#1e40af"}} size={80}/>
            <h1>CREDIT/DEBIT CARD</h1>
            <p>Pay securely with card</p>
            <button onClick={HandleCard}>PAY WITH CARD</button>
               </div>
            </div>
        {error && <h3 style={{color:'red',textAlign: "center" ,fontFamily: "sans-serif", fontSize: "18px"}}>{error}</h3>}
        <div className={style.iconEnd}>
        <div className={style.trust}>
            <FaLock size={50}/>
            <span>Secure Payment</span>
                </div>
        <div className={style.trust}>
            <FaShieldAlt size={50}/>
            <span>100% Guarantee</span>
                </div>
        <div className={style.trust}>
            <FaHeadset size={50} />
            <span>24/7 support</span>
                </div>



    </div>
    </div>
    )
}

export default SelectPaymentMethod;