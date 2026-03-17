import { useNavigate } from "react-router-dom";
import { clearAccessToken } from "../Services/token";
import { useEffect} from "react";
import api from '../Services/api';
function Logout(){
    const navigate = useNavigate()
    useEffect( () => {

        const handleLogOut = async () => {
            try{
                const res = await api.post('/logout');
                clearAccessToken();
                navigate("/login",{replace: true});
            }
            catch(err){
                console.log(err);
            }
        }
        handleLogOut();
    },[]);

    return null
}

export default Logout;