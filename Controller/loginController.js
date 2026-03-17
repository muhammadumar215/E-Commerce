const UserLoginModel = require("../Models/UserModel")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const{validationResult} = require("express-validator");
const {generateAccessToken,generateRefreshToken} = require('../Helpers/tokens');

const RegisterUser =  async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success: false, Message: errors.array()[0].msg});

    }
    try{
        const{username,email,password,role} = req.body;
        if(!username || !email ||!password){
            return res.status(400).json({success: false, Message: "Please enter all the fields"});
        }
        const emailexist = await UserLoginModel.findOne({email});
        if(emailexist){
            return res.status(400).json({success: false, Message: "Please Enter new email, this email is already exist"});
        }
        const hashpassowrd = await bcrypt.hash(password,10);
        const RegisterUser = await UserLoginModel.create({
            username: username,
            email: email,
            password: hashpassowrd,
            role: role
        });
        RegisterUser.password = undefined;

        const accessToken = generateAccessToken(RegisterUser._id); 
        const refreshToken = generateRefreshToken(RegisterUser._id);
        res.cookie("refreshToken", refreshToken,{
            httpOnly:true,
            secure:false, // true in production
            sameSite:"strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days expiery time 
        });

        return res.status(200).json({RegisterUser,accessToken})
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! User Registration Failed"})
    }
}

const LoginUser = async (req,res) =>  {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success:false, Message: errors.array()[0].msg});
    }
    try{
        const{email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({success: false, Message: "Please Enter all the fields"})
        }
        const userexist = await UserLoginModel.findOne({email});
        if(!userexist){
            return res.status(500).json({success: false, Message: "This user is not exist, Please register first"})
        }
        const varifypassword = await bcrypt.compare(password, userexist.password);
        if(!varifypassword){
            return res.status(500).json({success: false, Message: "Invalid Email or Password"})
        }
        const accessToken = generateAccessToken(userexist._id);
        const refreshToken = generateRefreshToken(userexist._id);
        res.cookie("refreshToken", refreshToken,{
            httpOnly:true,
            secure:false, // true in production
            sameSite:"strict",
            maxAge: 7*24*60*60*1000
        });
        return res.status(200).json({
            username: userexist.username,
            email: userexist.email,
            role: userexist.role,
            accessToken
        })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! User Login Failed"})
    }
}

const RefreshToken = async(req,res) => {
    try{
        const userId = req.user._id;
        const accessToken = jwt.sign(
            {id: userId},
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn: "15m"}
        );
        return res.status(200).json({success:true, accessToken});
    }
    catch(err){
         console.log(err);
        return res.status(500).json({success:false, Message: "Opps! Refresh Token faild"})
    }
}

const LogOut = async (req,res) => {
    try{
        res.clearCookie("refreshToken",{
            httpOnly:true,
            secure:false,
            sameSite:"strict"
        });
         return res.status(200).json({ success: true, message: 'Logged out successfully' });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false, Message: "Opps! LogOut faild"})
    }
}

module.exports = {RegisterUser, LoginUser, RefreshToken, LogOut};


//Cookie parser is a middleware in Express that reads cookies sent by the browser.
//Without it, req.cookies will be undefined — you can’t access cookies like refreshToken.
//Think of it like:
//Browser sends cookies → Middleware reads them → You can use them in your code

//Access token lives in memory, not cookie.
//Refresh token is NEVER read by frontend
//Only browser sends refresh token automatically