import { useEffect, useState } from "react";
import api from "../Services/api";
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom";
import style from '../style/cart.module.css';
import{AiOutlinePlus,AiOutlineMinus,AiFillDelete} from 'react-icons/ai';
import { useContext } from "react";
import { CheckOutContext } from "../Services/checkOutContext";
function Cart(){
    //const {cart,setCart} = useContext(CheckOutContext);
    const[cart,setCart] = useState({products:[]})
    const[error,setError] = useState(null);
    const navigate = useNavigate();
    useEffect( () => {
        getCart();
    },[]);

    const getCart = async () => {
        try{
        const res = await api.get('/cart');
        setCart(res.data ||  { products: [] });
    }
    catch(err){
        console.log(err);
    }
    }

    const handleDeleteCartItem = async(productId) => {
        try{
            
            const res = await api.delete(`/remove-to-cart/${productId}`);
            setCart(res.data.populatecart);
        }
        catch(err){
            console.log(err);

        }
    }

    const handleIncreaseItem = async (productId, currentQuantity) => {
        try{
            
            const res = await api.put(`/update-cart/${productId}`,{quantity: currentQuantity+1});  
            setCart(res.data.populatecart);
        }
        catch(err){
            console.log(err);
        }
    }

    const handleDecreaseItem = async (productId, currentQuantity) => {
        try{
            if(currentQuantity === 1) return;
            const res = await api.put(`/update-cart/${productId}`
                ,{quantity: currentQuantity-1}, // req.body
                );
            setCart(res.data.populatecart);
        }
        catch(err){
            console.log(err);
        }
    }

    const subtotal = cart.products.reduce( (accumlator, item) => {
        return accumlator + item.productId.price * item.quantity;
    },0);

    const handleCheckOut = () => {
        if(!cart.products || cart.products.length === 0){
            setError("Please First Add Item In The Cart")
        }
        else{
            navigate('/address');
        }
    }

    return(    
    <div>
        <NavBar />
        <div className={style.mainContainer}>
            {cart && cart.products && cart.products.length > 0? (
            cart.products.map((item) => (
            <div className={style.cartItem} key={item._id}>
            <img src={` http://localhost:5000/uploads/${item.productId.image}`} alt="amazon" />
            <div className={style.cart}>
            <p>Name: {item.productId.title}</p>
            <p>Price: {item.productId.price}</p>
            <p>
                <button onClick={() => handleIncreaseItem(item.productId._id, item.quantity)}>
                    <AiOutlinePlus size={15} />
                    </button>
                        {' '}  {item.quantity} {' '}
                <button onClick={() => handleDecreaseItem(item.productId._id, item.quantity)}>
                    <AiOutlineMinus size={15} />
                    </button>
                </p>
            <p>
                <button onClick={() => handleDeleteCartItem(item.productId._id)}><AiFillDelete size={20} /></button>
            </p>
            </div> 
            </div>
            )))
             : (<h1>The Cart is empty</h1> )}
            </div>
        <h2>SUBTOTAL: {subtotal}$</h2>
        <p style={{color: "red", fontSize: "20px"}}>{error}</p>
          <button onClick={handleCheckOut} className={style.checkoutbutton}>CHECKOUT</button>
        </div>
    )
}
export default Cart;