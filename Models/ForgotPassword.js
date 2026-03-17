const mongoose = require('mongoose');

const ForgotPasswordSchema = new mongoose.Schema({
    email:{
        type: String,
        required:true
    },
    otp:{
        type:String,
        required:true
    },
    expireAt:{
        type: Date,
        required:true
    }
});

ForgotPasswordSchema.index({expireAt: 1}, {expireAfterSeconds: 0});
const otpModel = mongoose.model("OTP", ForgotPasswordSchema);
module.exports = otpModel;