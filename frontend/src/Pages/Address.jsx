import { useState } from "react";
import NavBar from './NavBar';
import api from "../Services/api";
import style from '../style/Address.module.css';
import { useNavigate } from "react-router-dom";
function Address(){
    const[fullname, setFullname] = useState('');
    const[city, setCity] = useState("");
    const[phoneNumber,setphoneNumber]= useState("");
    const[streetAdress,setStreetAdress] = useState("");
    const[postalcode, setPostalcode] = useState("");
    const[error,setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            if(!fullname.trim() || !city.trim() || !phoneNumber.trim() || !streetAdress.trim() || !postalcode.trim()){
                setError("Please fill all the fields");
                return;
            }
            const res = await api.post("/addaddress", {
                "fullname":fullname,
                "city": city,
                "phoneNumber":phoneNumber,
                "streetAddress":streetAdress,
                "postalcode":postalcode
            });
            if(res.status===200){
                setFullname('');
                setCity('');
                setphoneNumber('');
                setStreetAdress('');
                setPostalcode('');
            }
            navigate('/paymentmethod');
        }
        catch(err){
            console.log(err);
            setError(err.response?.data?.Message);
        }
    }
   
    return(
        <div>
            <NavBar />
            <form onSubmit={handleSubmit}>
                <div className={style.MAINCONTAINER}>
            <h2>Add a New Address</h2>
            <label>Full Name </label><br />
            <input
               type="text"
               value={fullname}
               placeholder="FullName"
               onChange={(e) => setFullname(e.target.value)} /><br />
            <label>City </label><br />
             <input
               type="text"
               value={city}
               placeholder="City"
               onChange={(e) => setCity(e.target.value)} /> <br />
            <label>PhoneNumber </label><br />
            <input
               type="text"
               value={phoneNumber}
               placeholder="PhoneNumber"
               onChange={(e) => setphoneNumber(e.target.value)} /> <br />
            <label>StreetAddress </label><br />
             <input
               type="text"
               value={streetAdress}
               placeholder="StreetAddress"
               onChange={(e) => setStreetAdress(e.target.value)} /> <br />
            <label>PostalCode </label><br />
            <input
               type="text"
               value={postalcode}
               placeholder="PostalCode"
               onChange={(e) => setPostalcode(e.target.value)} /> <br />
               {error && <p>{error}</p>}
            <button type="submit">Submit</button>
            </div>
            </form>
        </div>
    )
}
export default Address;

    