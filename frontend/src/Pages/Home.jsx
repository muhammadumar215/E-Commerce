import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import style from '../style/home.module.css';
import api from '../Services/api';
import { Link } from "react-router-dom";
import { getAccessToken } from "../Services/token";
import { useContext } from "react";
import { AuthContext } from "../Services/AuthContext";
function Home(){
    const[products, setProducts] = useState([]);
    const[activemessageId, setactiveMessageId] = useState([]);
    useEffect(() => {
        if(!getAccessToken()) return;
        getProducts();
    },[])

    const getProducts = async() => {
        try{
            const res= await api.get('/products');
            setProducts(res.data);
        }
        catch(err){
            console.log(err);
        }
    }

    const handleClick = async (id) => {
        setactiveMessageId(prev => [...prev, id]);
        try{
            const res = await api.post(`/add-to-cart/${id}`,{},);
        }
        catch(err){
            console.log(err);
        }
    }

    return(
        <div>
            <NavBar />
        <p className={style.title}>WELCOME TO YOUR STORE</p>
        <p className={style.subtitle}>Discover Your Products</p>
        <div className={style.display}>
        { products.map((item) => (
            <div className={style.card} key={item._id}>
                <Link to={`/detailpage/${item._id}`}>
            <img src={`http://localhost:5000/uploads/${item.image}`} alt='shirt' />
              </Link>
            <h3>{item.title}</h3>
            <p>{item.price}$</p>
            {activemessageId.includes(item._id) && (
                <p>✅Added to Card</p>
            )}
            <button onClick={() => handleClick(item._id)}>Add to Cart</button>
            </div>
        ))
            
            
        }
        </div>
        </div>
    )
}

export default Home;