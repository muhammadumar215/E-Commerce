const mongoose = require("mongoose");

const orderschema =  new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"UserLogin",
        required: true
    },
    products:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required: true
            },
            quantity:{
                type: Number,
                required:true
            },
            price:{
                type: Number,
                required: true
            },
            title:{
                type: String,
                required: true
            }

        }
    ],
    totalprice:{
        type: Number,
        required: true
    },
    address:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"AddressModel",
        required: true
    },
    paymentMethod:{
        type:String,
        enum:["COD", "CARD"],
        required:true
    },
    paymentStatus:{
        type:String,
        enum:["Pending", "Paid", "Failed", "Pocessing", "Refunded", "Cancelled"],
        required:true,
        default:"Pending"
    },
    orderStatus:{
        type: String,
        enum: ['Pending', 'Shipped', 'Completed' ,'Cancelled'],
        default: 'Pending'
    },
    paymentIntentId:{
        type:String,
        required:false
    }
}, {timestamps:true});

const orderModel = mongoose.model('Orders', orderschema);
module.exports = orderModel;