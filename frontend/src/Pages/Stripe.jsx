import { useState } from "react";
import { useLocation,useNavigate } from "react-router-dom";
import { CardNumberElement,CardCvcElement,CardExpiryElement,useElements,useStripe } from "@stripe/react-stripe-js";
import api from "../Services/api";
import style from '../style/card.module.css';

function StripeCheckOut(){
    const stripe = useStripe();
    const elements = useElements();
    const location = useLocation();
    const navigate = useNavigate();
    const orderId = location.state?.orderId;
    const [loading,setLoading] = useState(false);
    const[cardHolderName,setCardHolderName] = useState("");
    const[error,setError] = useState("");
      const CARD_OPTIONS = {
        style:{
            base:{
                fontSize: '16px',
                color: '#32325d',
                "::placeholder":{
                    color:"#aab7c4"
                }
            },
            invalid:{
                color: "#eb2902ff"
            }

        }

    }

    const HandlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        if (!stripe || !elements) {
            setLoading(false);
            return;
        }
        try{
        const res = await api.post('/create-payment-intent',{orderId});
        if(res.status===200){
            const clientSecret = res.data?.clientSecret;
            const cardElement = elements.getElement(CardNumberElement);
            const paymentResult = await stripe.confirmCardPayment(clientSecret, {
                payment_method:{
                card: cardElement
            }
        });
        if(paymentResult.error){
            const stripeError = paymentResult.error;
            let message = "Payment Failed, please try again";
            if(stripeError.code === "card_declined"){
                message = "Your card was declined";
            }
            else if(stripeError.code === "insufficient_funds"){
                message = "Insufficient funds on your card";
            }
            else if(stripeError.code === "network_error"){
                message = "Network issue. Please try again";
            }
            setLoading(false);
            setError(message);
            return;
        }
        if(paymentResult.paymentIntent.status === "succeeded"){
            setLoading(false);
            navigate('/orderconfirmation', {state: {orderId: orderId}});
            return;
        }
        setError("Payment could not be completed, please try again");
        return;
    }
}
     catch(err){
        setError(err.response?.data?.Message || "PaymentFailed");
        setLoading(false);
        return;
     }
}

 
    return(
        <div>
            <form onSubmit={HandlePayment}>
        <h1 className={style.heading}>Enter your payment details</h1>

        <div className={style.MAINCONTAINER}>
        <div className={style.Container}>

       <label>Card Number</label>
        <div className={style.cardField}>
            <CardNumberElement options={CARD_OPTIONS}/>
              </div>

    <div className={style.row}>
     <div className={style.field}>
       <label>CVC</label>
        <div className={style.cardField}>
            <CardCvcElement options={CARD_OPTIONS} />
           </div>
    </div>

        <div className={style.field}>
        <label>Expiry</label>
        <div className={style.cardField}>
            <CardExpiryElement options={CARD_OPTIONS} />
            </div>
        </div>
    </div>
    {error && <h3 style={{color:'red', textAlign:"center",fontFamily:"sans-serif", fontSize:"18px"}}>{error}</h3>}
        <button className={style.button} type="submit" disabled={loading}>{loading? "Processing" :"Submit"}</button>
            </div>
        </div>
            </form>
        </div>
    )
}

export default StripeCheckOut;

/* 
status: 'succeeded' → payment successful

status: 'requires_payment_method' → failed (card declined or other issue)

status: 'requires_action' → needs 3D Secure authentication

Other possible codes:

insufficient_funds

authentication_required (3D Secure failed)

network_error
If you use confirmCardPayment, Stripe handles 3D Secure automatically.
*/