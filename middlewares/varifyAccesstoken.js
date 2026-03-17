const jwt = require("jsonwebtoken");
const userModel = require("../Models/UserModel");

// middleware to protected routes
async function VerifyAccessToken(req,res,next){
    const accessToken = req.headers.authorization?.split(' ')[1];
    if(!accessToken){
        return res.status(401).json({success:false, Message: "ACCESS DENIED, No Access Token"});
    }
    try{
        const decoded = jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET); // it gives string id , req.user to know who is making the request
        
        const user = await userModel.findById(decoded.id);
        if(!user){
            return res.status(400).json({success: false, Message: "This user is not exist"});
        }
        req.user = user; // full user object
        next(); 
    }
    catch(err){
        console.log(err);
        if(err.name === 'TokenExpiredError'){
            return res.status(401).json({success:false,Message:"Access Token Expired"});
        }
        if(err.name === "JsonWebTokenError"){
            return res.status(401).json({success:false,Message:"Invalid Access Token"})
        }
        return res.status(500).json({success: false, Message: "Opps! Internal Server Error"})
    }

}

module.exports = VerifyAccessToken;



//jwt.verify() checks if the token is valid.
//"secret123" is the secret key used when the token was created.
//If valid, decoded contains the payload from the token (e.g., user ID, email).
//Example payload: { id: "12345", iat: 1698500000 }

//next = function to move to the next middleware