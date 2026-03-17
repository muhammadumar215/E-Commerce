import { useEffect, useState } from "react";
import style from '../style/home.module.css';
import api from '../Services/api';
import AdminNavBar from "./AdminNavBar";
import { Link } from "react-router-dom";

function AdminEditProduct(){
const[products, setProducts] = useState([]);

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
                <Link to={`/admin-handle-edit-product/${item._id}`}>
            <button> Edit </button>
                    </Link>
            </div>
        ))
            
            
        }
        </div>
        </div>
    )
}
export default AdminEditProduct;