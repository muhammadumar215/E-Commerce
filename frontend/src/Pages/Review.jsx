import { useEffect, useState } from "react";
import {Link} from 'react-router-dom'; 
import api from '../Services/api';
import style from '../style/Review.module.css';
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function Review({id}){
    const[reviews,setReviews] = useState([]);
    const[averageRating,setAverageRating] = useState(0);
    const[totalreview,setTotalReview] = useState(0);
    const[showLink,setShowLink] = useState(false);
    const[error,setError] = useState("");

    useEffect ( () => {
        if(id){
        getReview();
        getAverageRating();
        getLinkCodition();
    }
    },[id]);


    const getReview = async() => {
        try{
            const res = await api.get(`/product-review/${id}`);
            if(res.status===200){
                setReviews(res.data?.getreviews);
                setTotalReview(res.data?.getreviews?.length);
            }
        }
        catch(err){
             console.log(err);
            setError(err.response?.data?.Message);
        }
    }

    const getAverageRating = async () =>{
        try{
          
            const res = await api.post(`/average-rating/${id}`,{});
            if(res.status===200){
                setAverageRating(res.data?.averageStarRating);
            }
        }
        catch(err){
            console.log(err);
        }
    }

    const getLinkCodition = async () => {
        try{
            const res = await api.get(`/show-link/${id}`);
            if(res.data?.canReview){
                setShowLink(true);
            }
        }
        catch(err){
            console.log(err);
            setError(err.response?.data.Message);
        }
    }

    const showstars = (avg) => {
       return [...Array(5)].map((_,index) => {
        if(index + 1 <= avg){
           return <FaStar size={30} key={index} style={{color:'rgb(255,98,1)'}} /> 
           
        }
        else if(index < avg){
           return <FaStarHalfAlt size={30} key={index} style={{color:"rgb(255,98,1)", }}/>
        
        }
        else{
            return <FaRegStar size={30} key={index} style={{color:"rgb(255,98,1)"}}/>;
        }
    });
}

    return(
        <div>
            <Link to={`/add-review/${id}`}>{
                showLink && 
                <h3 style={{textAlign:'center'}}>How was your experience to this product?</h3> }
                </Link>
            <h1 style={{textAlign:'center'}}>Customer Reviews</h1>
            <div className={style.starandText}>
            <span>{showstars(averageRating)}</span>
            <span>{averageRating} out of 5</span>
              </div>
            <h3 style={{textAlign:"center"}}>{totalreview} Global Ratings</h3>

            <h1 style={{textAlign:"center"}}>Reviews from customers</h1>
            {reviews && reviews.length > 0? reviews.map((review) => (
                  <div key={review._id} className={style.card}>
            <div className={style.comment}>
                <span style={{fontWeight:'bold'}}>{review?.user?.username}</span>
                <span>{review.comment}</span>
            </div> 
            </div>
          ))
          :<h4 style={{color:'red', fontFamily:'sans-serif', fontSize:'18px', textAlign:'center'}}>No comment available</h4>}
           </div>
    )
}

export default Review;

  


