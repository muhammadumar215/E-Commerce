import api from "../Services/api";
import { useState } from "react";
import { useNavigate,useSearchParams } from "react-router-dom";
import {AiFillCheckCircle} from 'react-icons/ai';
import style from '../style/OTP.module.css';
function OTP(){
    const[otp,setOTP] = useState('');
    const[error,setError] = useState('');
    const [searchParams] = useSearchParams(); // it is a hook used for to read query parameter.
    const navigate = useNavigate();
    const email = searchParams.get("email");
    const handleOTP = async (e) => {
        e.preventDefault();
        if(!otp.trim()){
            setError("Please Enter the OTP");
            return;
        }
        try{
            const res = await api.post('/verifyotp',{email,otp});
            if(res.status===200){
                localStorage.setItem("temptoken",res.data.temporaryToken);
                navigate('/reset-password');
            }
        }
        catch(err){
            const serverMessage = err?.response?.data?.Message;
            setError(serverMessage);
        }
    }
    return(
        <div>
            <h1 className={style.heading}><AiFillCheckCircle size={38} />Verify OTP</h1>
            <h3>We have sent a 6 digit code to: {' '}
                <span style={{color:'red', fontSize:'20px'}}>{email}</span>
                </h3>
            <form onSubmit={handleOTP} className={style.Container}>
                <input 
                   type="text"
                   value={otp}
                   placeholder="Enter the OTP"
                   onChange={(e) => setOTP(e.target.value)} />
                   {error && <p style={{color:'red', fontSize:"18px"}}>{error}</p>}<br/>
                <button type="submit">SEND OTP</button>
            </form>
        </div>
    )
}

export default OTP;