const otpModel = require('../Models/ForgotPassword');
const userLogin = require("../Models/UserModel");
const {transport} = require('./NodeMailer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const createOTP = async(req,res) => {
    try{
        const {email} = req.body;
        if(!email){
            return res.status(400).json({success:false,Message:"Invalid Request, email missing"});
        }
        const emailExist = await userLogin.findOne({email});
        if(!emailExist){
            return res.status(404).json({success:false,Message:"This email is not registered"});
        }
        //generate otp 6 digit
        const otp = Math.floor(100000 +  Math.random() * 900000).toString();
        // expire at field
        const expireAt = new Date(Date.now() + 3 * 60 * 1000);
        await otpModel.create({
            email,
            otp,
            expireAt
        });
        await transport.sendMail({
            from:process.env.EMAIL_USER,
            to:email,
            subject:`YOU OTP CODE`,
            text:`YOUR OTP IS ${otp}, it will expire in 3 minutes`
        })
        console.log(`Your OTP IS ${otp}`);
        return res.status(200).json({success:true,Message:"OTP created successfully"});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"SOMETHING WENT WRONG, OTP CREATION FAILED"});
    }
}

const verifyOTP = async(req,res) => {
    try{
        const {email,otp} = req.body;
        if(!email || !otp){
            return res.status(400).json({success:false,Message:"Invalid Request"});
        }
        const recordOTP = await otpModel.findOne({email,otp});
        if(!recordOTP){
            return res.status(404).json({success:false,Message:"Invalid OTP"});
        }
        if(recordOTP.expireAt < Date.now()){
            return res.status(404).json({success:false,Message:"OTP time expire"});
        }
        const temporaryToken = jwt.sign(
            {email},
            process.env.SECRET_KEY,
            {expiresIn: '5m'}
        )
        return res.status(200).json({success:true,Message:"OTP verified successfully",temporaryToken});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Something went wrong,OTP verified failed"});
    }
}

const ResetPassword = async (req,res) => {
    try{
        const{newPassword, temporaryToken} = req.body;
        if(!newPassword || !temporaryToken){
            return res.status(400).json({success:false , Message:"Invalid Request"});
        }
        const decoded = await jwt.verify(temporaryToken,process.env.SECRET_KEY);
        if(!decoded){
            return res.status(400).json({success:false,Message:"Invalid Request,Token is not verified"});
        }
        const hashPassword = await bcrypt.hash(newPassword,10);
        await userLogin.findOneAndUpdate(
            {email:decoded.email},
            {password:hashPassword}
        );
        return res.status(200).json({success:true,Message:"PASSWORD RESET SUCCESSFULLY"});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Password Reset failed"});
    }
}

module.exports = {createOTP,verifyOTP,ResetPassword}