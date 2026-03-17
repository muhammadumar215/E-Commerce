const AddressModel = require("../Models/AddressModel");

export const addressValidation = async(req,res,next) => {
    const userAddress = await AddressModel.findOne({user: req.user._id});
    if(!userAddress){
        return res.status(403).json({success:false,Message:"Address is missing"});
    }
    next();
}