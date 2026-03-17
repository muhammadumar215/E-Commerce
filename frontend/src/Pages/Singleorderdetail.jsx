import { useEffect, useState } from "react";
import api from '../Services/api';
import { AiFillCheckCircle } from "react-icons/ai";
import { useParams } from "react-router-dom";
import style from '../style/AdminDetailOrder.module.css';
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom"; 
 
function SingleOrderDetails(){
    const [order, setOrderDetail] = useState(null);
    const[showconfirm, setShowConfirm] = useState(false);
    const[error,setError] = useState("");
    const[loading,setLoading] = useState(false);
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect( () => {
        handleUserOrder();
    },[]);


    const handleUserOrder = async () => {
        try{
            const res = await api.get(`/orderdetail/${id}`);
            if(res?.status === 200){
            setOrderDetail(res?.data?.populateorder);
            }
        }
        catch(err){
            console.log(err);
            setError(err.response?.data?.Message);
        }
    }

    const handleCancellOrder =  async () => {
        setLoading(true);
        try{
            const res = await api.post(`/refund-cancell-order/${id}`,{});
            if(res.status === 200){
                setShowConfirm(false);
                setLoading(false);
                navigate('/orderHistory');
            }
            else{
                setLoading(false);
                setError(res.data?.Message);
            }
        }
        catch(err){
            setLoading(false);
            console.log(err);
            setError(err.response?.data?.Message);
        }
    }

    const cancellOrder = order?.orderStatus === "Pending" &&
                         (order?.paymentMethod === "COD" || (order.paymentMethod ==="CARD" && order.paymentStatus === "Paid"))

    return(
        <div>
            <NavBar />
            <h1 className={style.top}><AiFillCheckCircle size={45}/> Order Details</h1>
            <h3>Customer Information</h3>
            <p>Name: {order?.address?.fullname}</p>
            <p>PhoneNumber: {order?.address?.phoneNumber}</p>
            <h3>Shipping Address</h3>
            <p>Street: {order?.address?.streetAddress}</p>
            <p>City: {order?.address?.city}</p>
            <p>Postal Code: {order?.address?.postalcode}</p>
            <h3>Products</h3>
            <div className={style.RowHeader}>
                <span>Product Name</span>
                <span>QTY</span>
                <span>Price</span>
            </div>
            {order?.products?.map((item) => (
                <div key={item._id } className={style.productsRow}>
                    <span>{item.productId?.title}</span>
                    <span>{item.quantity}</span>
                    <span>{item.price}</span>
                </div>
            ))}
            <h3>Total Amount: {order?.totalprice}</h3>
             {error && <p style={{color:"red", fontFamily:'sans-serif', fontSize:'20px', textAlign:'center'}}>{error}</p>}
            <div className={style.buttonUpdateDelete}>
            {cancellOrder && (
            <button onClick={() => setShowConfirm(true)} className={style.buttonstyling}>Cancell Order</button> )}
              </div>
            {showconfirm && 
                <div className={style.overlay}>
                    <div className={style.box}>
                    <h3>Cancel Order?</h3>
                    <h3>This will Cancel this order?</h3>
                    <div className={style.boxbutton}>
                        <button onClick={() => setShowConfirm(false)} className={style.Cancellbutton}>Cancel</button>
                        <button onClick={handleCancellOrder} className={style.Deletebutton} disabled = {loading}>
                            {loading? "Processing" : "Done"}
                            </button>
                    </div>
                    </div>
                </div>
            }           
        </div>
    )
}

export default SingleOrderDetails;