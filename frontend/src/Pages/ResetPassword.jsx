import { useState } from "react";
import api from "../Services/api";
import {useNavigate} from "react-router-dom";
import style from '../style/ResetPassword.module.css';
import {AiFillCheckCircle} from 'react-icons/ai';
function ResetPassword(){
    const[newPassword,setNewPassword] = useState('');
    const[error,setError] = useState('');
    const navigate = useNavigate();
   
     const handlepassword = async(e) => {
        e.preventDefault();
        if(!newPassword.trim()){
            setError("Please Enter the Password");
            return;
        }
        try{
            const temporaryToken = localStorage.getItem("temptoken");
            if(!temporaryToken){
                setError("Your session expired please restart forgot password process");
                return;
            }
            const res = await api.post('/reset-password',{newPassword,temporaryToken});
            if(res.status===200){
                alert("Passwrod Updated successfully");
                localStorage.removeItem("temptoken");
                navigate('/login');
            }
        }
        catch(err){
            setError(err.response?.data?.Message);
        }
     }


    return(
        <div>
            <h1 className={style.heading}><AiFillCheckCircle size={38} />Reset Password</h1>
            <h3>Please Enter your new password</h3>
            <form onSubmit={handlepassword} className={style.Container}>
                <input 
                    type="text"
                    value={newPassword}
                    placeholder="Password"
                    onChange={(e) => setNewPassword(e.target.value)} />
            {error && <p>{error}</p>} <br />
                <button type='submit'>Done</button>
            </form>
            </div>
    )
}

export default ResetPassword;