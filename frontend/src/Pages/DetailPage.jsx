import { useEffect, useState } from "react";
import api from "../Services/api";
import { useParams } from "react-router-dom";
import AdminNavBar from './AdminNavBar';
import style from '../style/DetailPage.module.css';
import Review from "./Review";

function DetailPage(){
    const[productDetail, setProductDetail] = useState({});
    const[error,setError] = useState("");
    const[mainIndex,setMainIndex] = useState(0);
    const {id} = useParams();
    useEffect( () => {
        getOneProduct();
    },[]);
    const getOneProduct = async () => {
        try{
            const res = await api.get(`/getoneproduct/${id}`);
            if(res.status===201){
            setProductDetail(res.data);
            }
        }
        catch(err){
            console.log(err);
            setError(err.response?.data?.Message);
        }
    }
    return(
        <div>
            <AdminNavBar />
            <div className={style.MainContainer}>
        <div className={style.mainImagesContainer}>
        {productDetail?.images?.length > 0 ? (
            <>
        {/* Main Image */}
        <img
          src={`http://localhost:5000/uploads/${productDetail.images[mainIndex]}`}
          alt="Product"
          className={style.displayImage}
        />

        {/* Side Images */}
        <div className={style.sideImagesContainer}>
          {[
            ...productDetail.images.slice(0,mainIndex),
            ...productDetail.images.slice(mainIndex+1)
          ].map((image, index) => (
            <img
              key={index}
              src={`http://localhost:5000/uploads/${image}`}
              alt={`Product ${index}`}
              className={style.sideImages}
              onClick={() => setMainIndex(productDetail.images.indexOf(image))}/>
          ))}
        </div>
      </>
    ) : (
      <p>Loading.....</p>
    )}
  </div>


             <div className={style.InforContainer}>
            <h3>Product Name: {productDetail.title}</h3>
            <h3>About this item: </h3>
            {
                <ul>
                    {productDetail.description?.split('.')
                    .filter(item => item!== '')
                    .map((item,index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            }
            <h3>Price: {productDetail.price}</h3>
                </div>
            </div>
            {error && <p style={{color:'red', fontFamily:'sans-serif', textAlign:"center", fontSize:'20px'}}>{error}</p>}
            <Review id={id} />
        </div>
    )
}

export default DetailPage;