import { useEffect, useState } from "react";
import style from '../style/home.module.css';
import api from '../Services/api';
import {AiFillDelete} from 'react-icons/ai';
import AdminNavBar from "./AdminNavBar";
import { Link } from "react-router-dom";
function AdminHome(){
    const[products, setProducts] = useState([]);
    const[confirmation, setConfirmation] = useState(false);
    const[productId, setProductId] = useState(null);

    useEffect(() => {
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

    const handleDelete = async (id) => {
        try{
            setConfirmation(false);
            const res = await api.delete(`/deleteproduct/${id}`);
            if(res.status === 200){
            setProducts(prev => prev.filter(product => product._id !== id));
            }
        }
        catch(err){
            console.log(err);
        }
        
    }

    return(
        <div>
            <AdminNavBar />
        <p className={style.title}>WELCOME TO YOUR STORE</p>
        <p className={style.subtitle}>Discover Our Products</p>
        <div className={style.display}>
        { products.map((item) => (
            <div className={style.card} key={item._id}>
                <Link to={`/detailpage/${item._id}`}>
            <img src={`http://localhost:5000/uploads/${item.images[0]}`} alt='shirt' />
              </Link>
            <h3>{item.title}</h3>
            <p>{item.price}$</p>
            <div className={style.ArrangeDeletebuttonAndIcon}>
            <button onClick={() => {
                setConfirmation(true);
                setProductId(item._id);
            }}> Delete:
                <AiFillDelete size={16}/>
                 </button>
            </div>
            {confirmation && productId === item._id && (
              <div className={style.overlay}>
                <div className={style.box}>
                    <h5>Delete Product?</h5>
                    <h5>Are you sure you want to delete this product?</h5>
                    <div className={style.buttonstyle}>
                    <button onClick={() => setConfirmation(false)} className={style.Nobutton}>Cancell</button>
                    <button onClick={() => handleDelete(item._id)} className={style.Yesbutton}>Delete</button>
                     </div>
                    </div>
                </div>
            )}
            </div>
        ))
            
            
        }
        </div>
        </div>
    )
}

export default AdminHome;