const jwt = require("jsonwebtoken");
const userModel = require("../Models/UserModel");

async function VerifyRefreshToken(req,res,next){
    try{
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(401).json({success:false, Message: "No token, Access Denied"})
        }
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        const userExist = await userModel.findById(decoded.id);
        if(!userExist){
            return res.status(401).json({success:false,Message:"This user is not exist in our record"});
        }
        req.user = userExist;
        next();
    }
    catch(err){
        console.log(err);
        if(err.name === "TokenExpiredError"){
            return res.status(401).json({success:false,Message:"Refresh Token Expired"});
        }
        if(err.name === "JsonWebTokenError"){
            return res.status(401).json({success:false,Message:"Invalid Refresh Token"});
        }
        return res.status(500).json({success:false,Message:"Verify Refresh Token faild"});
    }
} 

module.exports = VerifyRefreshToken;