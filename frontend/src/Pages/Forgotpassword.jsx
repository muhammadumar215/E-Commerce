import { useState } from "react";
import api from '../Services/api';
import { useNavigate } from "react-router-dom";
import {AiFillCheckCircle} from 'react-icons/ai';
import style from '../style/Forgotpassword.module.css';
function ForgotPassword(){
    const[email,setEmail] = useState('');
    const[error,setError] = useState('');
    const navigate = useNavigate();

    const handleEmail = async (e) => {
        e.preventDefault();
    if(!email.trim()){
        setError("Please Enter the email");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        setError("Please Enter the valid Email");
        return;
    }
        try{
            const res = await api.post('/forgotpassword',{email});
            if(res.status===200){
                navigate(`/verify-otp?email=${email}`);
                setEmail('');
            }
        }
        catch(err){
            const serverMessage = err?.response?.data?.Message;
            setError(serverMessage);
            setEmail('');
        }
    }
    return(
        <div>
            <form onSubmit={handleEmail}>
            <h1 className={style.heading}> <AiFillCheckCircle size={38} />Forgot Password</h1>
            <h3 className={style.secondheading}>Enter Your Registered Email</h3>
            <div className={style.inputContainer}>
            <input  className={style.inputbox}
                   type="text"
                   value={email}
                   placeholder="umar@gmail.com"
                   onChange={(e) => setEmail(e.target.value)} />
                    <br />
                   {error && <p style={{color:'red', textAlign:'center', fontSize:'14px'}}>{error}</p>}
                   <br />
                <button type="submit">SEND</button>
                </div>
            </form>
        </div>
    )
}

export default ForgotPassword;  

