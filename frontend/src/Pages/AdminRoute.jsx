import { useEffect } from 'react';
import {useNavigate} from 'react-router-dom';

const AdminRoute = ({children}) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect( () => {
        if(!user){
        navigate('/login');
        }

       else if(user.role !== "admin"){
        navigate('/home');
    }

    },[user,navigate]);

    if (!user || user.role !== "admin") return null;
    return children;
};

export default AdminRoute;