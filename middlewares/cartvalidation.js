const cartModel = require("../Models/cartModel");

const cartValidation = async(req,res,next) => {
    const cart = await cartModel.findOne({user:req.user._id});
    if(!cart || cart.products.length===0){
        return res.status(403).json({success:false,Message:"cart is empty, first add product to cart"});
    }
    next();
}

module.exports = cartValidation;