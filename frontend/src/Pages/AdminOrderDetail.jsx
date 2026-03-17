import { useEffect, useState } from "react";
import api from '../Services/api';
import { AiFillCheckCircle } from "react-icons/ai";
import { useParams } from "react-router-dom";
import style from '../style/AdminDetailOrder.module.css';
import AdminNavBar from './AdminNavBar';
import { useNavigate } from "react-router-dom";
function AdminGetSingleUserDetails(){
    const [order, setOrderDetail] = useState(null);
    const[showconfirm, setShowConfirm] = useState(false);
    const[updateConfirm, setUpdateConfirm] = useState(false);
    const[orderStatus, setStatus] = useState('Pending');
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect( () => {
        handleUserOrder();
    },[]);

    useEffect( () => {
        if(order){
            setStatus(order?.orderStatus);
        }
    },[order]);

    const handleUserOrder = async () => {
        try{
            const res = await api.get(`/userorderdetail/${id}`);
            if(res?.status === 200){
            setOrderDetail(res?.data?.populateorder);
            }
        }
        catch(err){
            console.log(err);
        }
    }

    const handleDelete =  async () => {
        try{
            const res = await api.delete(`/deleteorder/${id}`);
            if(res.status === 200){
                setShowConfirm(false);
                navigate('/admincustomerorders');
            }
        }
        catch(err){
            console.log(err);
        }
    }

    const handleUpdateStatus = async () => {
        try{
            const res = await api.post(`/updatestatus/${id}`,{orderStatus});
            if(res.status===200){
                setUpdateConfirm(false);
                setStatus(res?.data?.getorder?.orderStatus);
            }
        }
        catch(err){
            console.log(err);
        }
    }
    return(
        <div>
            <AdminNavBar />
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
            <h3>Payment Method: {order?.paymentMethod}</h3>
                <div className={style.displaylist}>
            <h3>Order Status: {orderStatus}</h3>
            <select value={orderStatus} onChange={(e) => setStatus(e.target.value)} >
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            </select>
                        </div>
            <div className={style.buttonUpdateDelete}>
            <button onClick={() => setUpdateConfirm(true)} className={style.buttonstyling}>Update</button>
            <button onClick={() => setShowConfirm(true)} className={style.buttonstyling}>Delete</button> 
              </div>
            {updateConfirm && 
                <div className={style.overlay}>
                    <div className={style.box}>
                    <h3>Update Order Status?</h3>
                    <h3>This will update order status?</h3>
                    <div className={style.boxbutton}>
                        <button onClick={() => setUpdateConfirm(false)} className={style.Cancellbutton}>Cancell</button>
                        <button onClick={handleUpdateStatus} className={style.Deletebutton}>Update</button>
                    </div>
                    </div>
                </div>
            }           
            {showconfirm && 
                <div className={style.overlay}>
                    <div className={style.box}>
                    <h3>Delete Order?</h3>
                    <h3>This will delete this order?</h3>
                    <div className={style.boxbutton}>
                        <button onClick={() => setShowConfirm(false)} className={style.Cancellbutton}>Cancell</button>
                        <button onClick={handleDelete} className={style.Deletebutton}>Delete</button>
                    </div>
                    </div>
                </div>
            }           
        </div>
    )
}

export default AdminGetSingleUserDetails;