import { useState } from 'react';
import style from '../style/style.module.css';
import { useNavigate,Link } from 'react-router-dom';
import api from '../Services/api';
import { SetAccessToken } from '../Services/token';

function Login(){
    const[email,setEmail] = useState('');
    const[password,setPassword]= useState('');
    const[error,setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!email.trim() || !password.trim()){
            setError("All fields are Required");
            return;
        }
        
        const emailpattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailpattern.test(email)){
            setError("Invalid Email Patter");
            return;
        }
        try{
            const res = await api.post('/login',{email,password});
            if(res.status === 200){
            SetAccessToken(res.data?.accessToken);
            localStorage.setItem("user", JSON.stringify({
                username: res.data.username,
                email: res.data.email,
                role: res.data.role
            }));
            const user = JSON.parse(localStorage.getItem("user"));
            if(user?.role==="admin"){
                navigate('/adminhome');
            }
            else{
                navigate('/home');
            }
        }
        }
        catch(err){
            console.log(err);
            const serverMessage = err?.response?.data?.Message;
            setEmail('');
            setPassword('');
            setError(serverMessage);
        }
    }
    return(
        <div className={style.centerInputfield}>
            <form onSubmit={handleSubmit}>
              <input className={style.inputfield}
              type='email'
              value={email}
              placeholder='email.@gmail.com'
              onChange={e => setEmail(e.target.value)} />
              <br /> <br />
              <input className={style.inputfield}
              type='password'
              value={password}
              placeholder='Password...'
              onChange={e => setPassword(e.target.value)} />
              <br /> <br />
              {error && <p style={{fontFamily: "sans-serif", color: 'red'}}>{error}</p>}
              <button type='submit' className={style.RegisterButton}>Login</button>
              <br/> 
              <p> Don't have account {" "}
                 <Link to='/register' style={{textDecoration: "underline", color:"blue"}}>Sign Up</Link></p>
                 </form>
              <Link to='/forgotpassword'><p>Forgot Password?</p></Link>
           </div>
        
    )
}

export default Login;