const mongoose = require("mongoose");
const orderModel = require("../Models/ordersModel");
const cartModel = require("../Models/cartModel");
const AddressModel = require("../Models/AddressModel");

const placeOrder = async(req,res) => {
    try{
        const userId = req.user?._id;
        const {PaymentMethod} = req.body;
        if(!PaymentMethod || !userId){
            return res.status(400).json({success:false,Message:"Please select the payment method or unauthorized user"});
        }
        if(PaymentMethod !== "COD" && PaymentMethod !== "CARD"){
            return res.status(400).json({success:false,Message:"only COD and Card are accepted now"})
        }
        const getUserCart = await cartModel.findOne({user: userId}).populate('products.productId');
        if(!getUserCart || getUserCart.products.length === 0){
            return res.status(400).json({success: false, Message: "Cart is empty, First Add Product To Cart"});
        }
        let totalprice = 0;
        const orderProducts = getUserCart.products.map(item => {
            const price = item.productId.price * item.quantity;
            totalprice += price;
            return{
                productId: item.productId._id,
                title: item.productId.title,
                quantity: item.quantity,
                price: item.productId.price
            }
        });
        const userAddress = await AddressModel.findOne({user: userId}).sort({_id: -1});
        if(!userAddress){
            return res.status(400).json({success:false,Message:"Please enter address before place order"});
        }
        const order = await orderModel.create({
            user: userId,
            products: orderProducts,
            totalprice: totalprice,
            address: userAddress._id,
            paymentMethod: PaymentMethod,
            paymentIntentId: null
        });
        const PopulateOrder = await order.populate("address", "fullname streetAddress" );
        if(PaymentMethod === "COD"){
        getUserCart.products = [];
        await getUserCart.save();
        return res.status(200).json({success:true, orderId: order._id});
    }
       if(PaymentMethod === "CARD"){
        return res.status(200).json({success:true,orderId: order._id})
    }

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Place order is failed"});
    }
}

const getSingleOrderDetails = async(req,res) => {
    try{
        const userId = req.user._id;
        const orderId = req.params.id;
         if(!orderId || !mongoose.Types.ObjectId.isValid(orderId)){
            return res.status(400).json({success: false, Message: "First place order than order confirmation is happen"});
        }
        // we make object
        let query = {_id: orderId}
        if(req.user.role !== "admin"){
            query.user = userId
        }
        const getorder =  await orderModel.findOne(query).populate('products.productId');
        if(!getorder){
            return res.status(404)({success: false, Message: "Order not fond or un authorized user"});
        }
        const populateorder = await getorder.populate('address'); 
        return res.status(200).json({success: true, populateorder});
        }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Getting orders failed"});
    }
}

const getAllOrders = async(req,res) => {
    try{
        const userId = req.user?._id;
        const getorder =  await orderModel.find().populate('address');
        return res.status(200).json({success: false, getorder});
        }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Getting ALL orders failed e.g(admin)"});
    }
}

const deleteorder = async(req,res) => {
    try{
        const orderId = req.params.id;
        if(!orderId){
            return res.status(400).json({success:false, Message: "Order Id is Missing"});
        }
        const orderExist = await orderModel.findByIdAndDelete(orderId);
        if(!orderExist){
            return res.status(404).json({success:false, Message: "This order is not exist"});
        }
        return res.status(200).json({success: true, Message: "Order Deleted Successfully"});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Delete order failed"});
    }
}

const updateStatus = async (req,res) => {
    try{
        const orderId = req.params.id;
        const {orderStatus} = req.body;
        if(orderStatus !== 'Pending' && orderStatus!=='Shipped' && orderStatus !=="Cancelled" && orderStatus !== "Completed"){
            return res.status(400).json({success:false, Message: "Order Status is only Pending,Completed,Cancelled"})
        }
         if(!orderId){
            return res.status(400).json({success:false, Message: "Order Id is Missing"});
        }
        if(!orderStatus){
            return res.status(400).json({success:false, Message: "Please send the updatstatus"});
        }
        const getorder = await orderModel.findById(orderId);
        if(!getorder){
            return res.status(404).json({success:false,Message:"This order is not exist"})
        }
        getorder.orderStatus = orderStatus;
        await getorder.save();    
        return res.status(200).json({success:true, getorder});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Updat status failed"});
    }
}

const GettingSales = async (req,res) => {
    try{
        const{startdate , enddate} = req.query;
        if(!startdate || !enddate){
            return res.status(400).json({success:false,Message:"Invalid Request, dates are missing"});
        }
        // convert into Date objects
        const start = new Date(startdate);
        const end = new Date(enddate);
        //include end day fully
        end.setHours(23,59,59,999);

        const getOrders = await orderModel.find({
            status:'Completed',
            createdAt:{$gte: start, $lte: end}
        }).populate("address", "fullname streetAddress");
        const totalSales = getOrders.reduce((accumlator,currentValue) => {
            return accumlator + currentValue.totalprice;
        },0);
        const totalorders = getOrders.length;
        return res.status(200).json({success:true,totalSales,totalorders,getOrders}); 
    }
     catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Getting Sales Failed"});
    }
}

const getsingleuserallorders = async(req,res)=>{
        try{
            const userId = req.user._id;
            if(!userId){
                return res.status(400).json({success:false,Message:"Access Denied"});
            }
            const getOrders = await orderModel.find({user: userId}).populate('address', 'fullname streetAddress'); 
            if(getOrders.length===0){
                return res.status(404).json({success:false,Message:"No order Exist"});
            }
            return res.status(200).json({success:true,getOrders});
        }
        catch(err){
            console.log(err);
            return res.status(500).json({success:false,Message:"Getting single user all orders failed"});
        }
    }

const cancellOrder = async(req,res) => {
    try{
        const userId = req.user._id;
        const orderId = req.params.id;
        if(!userId || !orderId){
            return res.status(400).json({success:false,Message:"Invalid Request"});
        }
        const orderExist = await orderModel.findOne({_id: orderId, user: userId});
        if(!orderExist){
            return res.status(404).json({success:false,Message:"This order is not exist, un-authorized user"});
        }
        if(orderExist.orderStatus === 'Completed' || orderExist.orderStatus === 'Shipped'){
            return res.status(400).json({success:false,Message:"Sorry, the order is completed and Shipped"});
        }
        orderExist.orderStatus = "Cancelled";
        await orderExist.save();
        return res.status(200).json({success:true,Message:"Order is Cancelled"});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Opps! Cancell order failed"});
    }
}
module.exports = {placeOrder,getSingleOrderDetails,getAllOrders,deleteorder,updateStatus,GettingSales,getsingleuserallorders,cancellOrder}