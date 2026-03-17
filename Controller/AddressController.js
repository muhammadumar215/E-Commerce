const AddressModel = require("../Models/AddressModel");
const userModel = require("../Models/UserModel");

const addAddress = async(req,res) => {
    try{
        const userId = req.user._id;
        const {fullname,phoneNumber,city,streetAddress,postalcode} = req.body;
        if(!fullname || !phoneNumber || !city || !streetAddress || !postalcode){
            return res.status(400).json({success: false, Message: "Please fill all the fields"});
        }
        const userExist = await userModel.findById(userId);
        if(!userExist){
            return res.status(404).json({success: false, Message: "This user is not exist"});
        }
        const AddAddress = await AddressModel.create({
            user: userId,
            fullname: fullname,
            phoneNumber: phoneNumber,
            city: city,
            streetAddress: streetAddress,
            postalcode: postalcode
        });
        return res.status(200).json(AddAddress);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "AddAddress Failed"});
    }
}

const getAddress = async (req,res) => {
    try{
        const userId = req.user._id;
        const findUserInAddress =  await AddressModel.findOne({user: userId});
        if(!findUserInAddress){
            return res.status(404).json({success: false, Message: "This user is not exist in the address database"});
        }
        return res.status(200).json(findUserInAddress);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "gettingAddress Failed"});
    }
}

module.exports = {addAddress,getAddress};