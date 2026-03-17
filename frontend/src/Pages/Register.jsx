import { useState } from 'react';
import style from '../style/style.module.css';
import { useNavigate,Link } from 'react-router-dom';
import api from '../Services/api';
import { SetAccessToken } from '../Services/token';

function Register(){
    const[username, setUsername] = useState("");
    const[email,setEmail] = useState('');
    const[password,setPassword]= useState('')
    const[error,setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!username.trim() || !email.trim() || !password.trim()){
        setError("All field are required");
        return;
        }

        const emailpattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailpattern.test(email)){
            setError("Invalid Email Pattern");
            return;
        }

        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if(!passwordPattern.test(password)){
            setError("Password must be at least 8 characters long including letters,symbols uppercase and lowercase");
            return;
        }

        try{
            const res = await api.post('/Register', {username,email,password});
            SetAccessToken(res.data?.accessToken);
            localStorage.setItem('user', JSON.stringify({
                username: res.data.username,
                email: res.data.email,
                role: res.data.role
            }));
            const user = JSON.parse(localStorage.getItem("user"));
            if(user.role === "admin"){
                navigate('/adminhome');
            }
            else{
                navigate('/home');
            }

        }
        catch(err){
            console.log(err);
           const serverMessage = err.response?.data?.Message;
           setEmail('');
          setError(serverMessage);
        }
    }

    return(
        <div className={style.centerInputfield}>
            <form onSubmit={handleSubmit}>
            <input className={style.inputfield}
              type='text'
              value={username}
              placeholder='UserName...'
              onChange={e => setUsername(e.target.value)} />
              <br /> <br />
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
              {error && <p style={{fontFamily: 'sans-serif', color: "red"}}>{error}</p> }
              <button type='submit' className={style.RegisterButton}>Register</button>
              <br />
              <p>Already have an account {" "}
                <Link to='/login' style={{textDecoration: "underline", color:"blue"}}>Login</Link>
              </p>
              </form>
        </div>
    )
}

export default Register;