const mongoose = require("mongoose");
const dotenv = require ("dotenv");
dotenv.config();
const Stripe = require("stripe");// Import stripe Library so we used the stripe API'S.
const stripe = Stripe(process.env.STRIPE_SECRET_KEY); // our stripe object, we the help of "stripe" we call stripe APIS like creating a payment
const cartModel = require("../Models/cartModel");
const orderModel = require('../Models/ordersModel');
const addressModel = require("../Models/AddressModel");
const paymentLoginModel = require("../Models/paymentLog");
const userModel = require("../Models/UserModel");
const createPaymentIntent = async(req,res) => {
    try{
        const userId = req.user._id;
        const{orderId} = req.body;
         // amount in cents e.g 50$ => 5000
        if(!userId || !orderId || !mongoose.Types.ObjectId.isValid(orderId)){
            return res.status(400).json({success:false,Message:"Un_Authorized User"});
        }
        const order = await orderModel.findById(orderId);
        if(!order){
            return res.status(404).json({success:false,Message:"Order not found"});
        }
        if(order.paymentStatus === "Paid"){
            return res.status(400).json({success: false, Message: "Order already paid"});
        }
        const userAddress = await addressModel.findOne({user:userId});
        if(!userAddress){
            return res.status(404).json({success:false,Message:"Address is missing, invalid request"});
        }
        const cart = await cartModel.findOne({user:userId}).populate("products.productId");
        if(!cart || cart.products.length===0){
            return res.status(400).json({success:false,Message:"Cart is empty"});
        }
        const totalprice = order.totalprice;
        if(order.paymentIntentId){
            const intent = await stripe.paymentIntents.retrieve(order.paymentIntentId);
            return res.status(200).json({success:true,clientSecret: intent.client_secret})
        }
        const paymentIntent = await stripe.paymentIntents.create({ //Payment Intent → object in Stripe that represents a payment, tracks status, etc.
            amount: totalprice*100,
            currency: "usd",
            payment_method_types: ["card"],
            metadata:{
                userId:userId.toString(),
                orderId: orderId.toString(), 
            }
        });
        order.paymentIntentId = paymentIntent.id;
        await order.save();
        
        return res.status(200).json({success:true,clientSecret:paymentIntent.client_secret});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Internal server error"});
    }
}

const stripeWebHook = async (req,res) => {
    const signature = req.headers["stripe-signature"];
    let event;
    try{
    event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
    );
}
catch(err){
    console.log(err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
}
    res.json({received:true}); // respond early to stripe
        try{
            const paymentIntent = event.data.object;
            const userId = paymentIntent.metadata.userId;
            const orderId = paymentIntent.metadata.orderId;
        if(!userId || !orderId) return;

        const order = await orderModel.findById(orderId);

        if(!order) return;
        // check if already exist 
        const existingLog = await paymentLoginModel.findOne({
            orderId:orderId,
            eventType: event.type,
            "payload.id": paymentIntent.id
        });

        if(existingLog) return;
        // Log the webhook event
        let status = "information";
        if(event.type === "payment_intent.succeeded"){
            status = "success";
        }
        if(event.type === "payment_intent.payment_failed"){
            status =  "failed";
        }
        await paymentLoginModel.create({
            userId:userId,
            orderId:orderId,
            eventType:event.type,
            status: status,
            payload: paymentIntent
        });

        if(order.paymentStatus === "Paid") return; //idempotentcy check
        switch(event.type){
            case "payment_intent.succeeded":
                order.paymentStatus = "Paid";
                await order.save();
                await cartModel.updateOne({user: userId}, {$set:{products:[]}});
                break;

            case "payment_intent.payment_failed":
                order.paymentStatus = "Failed";
                await order.save();
                // Optional: send notification/email to user
                break;

            default:
                // Ignore other events
                break;
    }
}

    catch(err){
        console.log(err);
    }
}

const refundOrder = async(req,res) => {
    try{
        const userId = req.user._id;
        const orderId = req.params.id;
        if(!userId || !orderId){
            return res.status(400).json({success:false,Message:"orderId is required"});
        }
        const order = await orderModel.findOne({_id: orderId, user: userId,});
        if(!userId || !order){
            return res.status(404).json({success:false,Message:"User or Order is not exist"});
        }
        if(order.paymentStatus === "Refunded"){
            return res.status(400).json({success:false,Message:"Order is already Refunded"});
        }
        if(order.orderStatus !== "Pending"){
            return res.status(400).json({success:false,Message:"Invalid you order status is not pending, order cannot be cancelled"});
        }
        if(order.orderStatus === "Pending" && order.paymentStatus === "Paid"){
            await stripe.refunds.create({
                payment_intent: order.paymentIntentId
            });
        order.orderStatus = "Cancelled";
        order.paymentStatus = "Refunded";
        await order.save();
        return res.status(200).json({success:true,Message:"Order is cancelled and refunded"})
        }
        order.orderStatus = "Cancelled";
        order.paymentStatus = "Cancelled";
        await order.save();
        return res.status(200).json({success: true, Message: "Order cancelled successfully"});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Order Refunded or cancelled failed"});
    }
}

module.exports = {createPaymentIntent,stripeWebHook, refundOrder};







/*
Stripe is a payment processing platform.
It allows your app to accept credit/debit card payments, wallets, or other payment methods securely.

We use Stripe because:
It handles sensitive card data without storing it on our server (PCI compliant).
It provides easy APIs to create payments, refunds, subscriptions, etc.
It’s widely supported and trusted.

In short: Stripe = secure way to accept money online.



clientSecret is a one-time secret key that allows the frontend to complete a card payment safely
why it needed?
it link frontend payment to backend order
=>Temporary
=>one time use
=>safe to send to frontend


stripe only needs three things
one is amount 
second is currency
and the last one is secret key(backend only)
 */  

 
  