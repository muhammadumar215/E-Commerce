const mongoose = require("mongoose");

const paymentLogSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    orderId:{
        type: mongoose.Schema.Types.ObjectId,
        requried:true
    },
    eventType:{ // e.g payment.intent.succeeded
        type:String,
        required:true
    },
    status:{
        type:String, // e.g  success or fail
        required:true
    },
    payload:{
        type: Object // raw webhook data
    },
    receivedAt:{
        type:Date,
        default:Date.now
    }

});

const paymentLoginModel = mongoose.model("PaymentLogin", paymentLogSchema);
module.exports = paymentLoginModel;