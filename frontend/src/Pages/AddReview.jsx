import { useState } from "react";
import { useParams,useNavigate} from "react-router-dom";
import api from "../Services/api";
import NavBar from './NavBar';
import {FaStar,FaRegStar} from 'react-icons/fa';
import style from '../style/AddReview.module.css'
function AddReview(){
    const [stars,setStars] = useState(0);
    const [comment,setComment] = useState("");
    const [hover,setHover] = useState(0);
    const [error,setError] = useState("");

    const {id} = useParams();
    const navigate = useNavigate();
    
    const HandleReviews = async(e) => {
        e.preventDefault();
        try{
            if(stars === 0 || !comment.trim()){
                setError("Please review both stars and comment rating");
                return;
            }
            const res = await api.post(`/user-review-product/${id}`,{stars,comment});
            if(res.status===200){
                navigate('/home');
            }
            else{
                setError(res.data?.Message)
            }
        }
        catch(err){
            console.log(err);
            setError(err.response?.data?.Message);
        }
    }
    const showStar = () => {
        return [...Array(5)].map( (_,index) => {
            const starvalue = index + 1;
            const isActive = starvalue <= (hover || stars);
            
            return isActive?(
                <FaStar key={index} size={38} style={{color:'rgb(255,98,1)', cursor:"pointer"}}
                onClick={() => {setStars(starvalue); setError("")}}
                 onMouseEnter={() => {
                    if(starvalue>stars){
                    setHover(starvalue)
                }}}
                onMouseLeave={() => setHover(0)}/>
            )
            :(  
                <FaRegStar key={index} size={38} style={{color:'rgb(255,98,1)', cursor:"pointer"}}
                onClick={() =>{ setStars(starvalue); setError("")}}
                 onMouseEnter={() => {
                    if(starvalue >= stars){
                    setHover(starvalue)
                    }
                }}
                onMouseLeave={() => setHover(0)} />
            )
        })
    }

    return(
        <div>
              <NavBar />
            <form onSubmit={HandleReviews}>
            <h1 style={{textAlign:"center"}}>Share your experience to this product?</h1>
            <div className={style.starandbutton}>
           <span>{showStar()}</span>
           { stars > 0 &&
           <span><button type="button" onClick={() => setStars(0)}>Clear</button></span>}
             </div>

            <div className={style.textcomment}>
                <h3>Write a review</h3>
                <textarea 
                   type="text"
                   rows={10}
                   cols={50}
                   placeholder="write your experience here......"
                   onChange={(e) => setComment(e.target.value)} />
                {error && <p style={{color:"red", fontFamily:"sans-serif", fontSize:"20px", textAlign:"center" }}>{error}</p>}
                <button type="submit">Submit</button>
            </div>
            </form>
        </div>
    )
}

export default AddReview;



 