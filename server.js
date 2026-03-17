const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const Route = require('./Routes/loginRoute');
const PaymentRoute = require('./Routes/paymentRoute');
const ProductRoute = require('./Routes/productRoute');
const CartRoute = require("./Routes/cartRoute");
const orderRoute = require("./Routes/orderRoute");
const AddressRoute = require("./Routes/addressRoute");
const ForgotPassword = require('./Routes/forgotpassword');
const ReviewRoute = require('./Routes/reviewRoute');
dotenv.config();
// middlewares 
app.use((req,res,next) => {
    if(req.originalUrl==="/stripe-webhook"){
        next(); //skip json parsing for webhook
    }
    else{
        express.json()(req,res,next);
    }
});
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
//Routes
app.use(cors({
    origin: "http://localhost:3000",
    credentials:true
}));
app.use(Route);
app.use(ProductRoute);
app.use(CartRoute);
app.use(orderRoute);
app.use(AddressRoute);
app.use(ForgotPassword);
app.use(ReviewRoute);
app.use(PaymentRoute);

//static files
app.use('/uploads', express.static("uploads"));
mongoose.connect(process.env.MONGO_URL)
.then( () => {
    console.log("mongodb db is connected successfully");
    app.listen(5000, () => {
        console.log("server is running on http://localhost:5000");
    })
})
.catch( () => {
    console.log("Oops! Mongodb connection failed")
})




