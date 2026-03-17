const express = require("express");
const cartModel = require("../Models/cartModel");

const addCart = async(req,res) => {
    try{
        const userId = req.user?._id;
        const ProductId = req.params.productId;
        let cart = await cartModel.findOne({user: userId});
        if(!cart){
            cart = await cartModel.create({
                user: userId,
                products: [{productId: ProductId, quantity: 1}]
            });
        }
        else{
            const item = cart.products.find(p => p.productId?.toString() === ProductId);
            if(item){
                item.quantity += 1;
            }
            else{
                cart.products.push({productId: ProductId, quantity:1});
            }
            await cart.save();
        }
         const populatecart = await cart.populate('products.productId', 'title');
        return res.status(200).json({success: true, populatecart});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Adding cart failed"})
    }

}

const RemoveFromCart =  async (req,res) => {
    try{
        const userId = req.user?._id;
        const ProductId = req.params.productId;
        let cart = await cartModel.findOne({user: userId});
        if(!cart){
            return res.status(400).json({success: false, Message: "This cart is not exist"});
        }
        cart.products = cart.products.filter(p => p.productId._id.toString() !== ProductId);
        await cart.save();
        const populatecart = await cart.populate('products.productId', 'title price image')
        return res.status(200).json({success: true, populatecart});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Product Removing from cart failed"});
    }

}

const updateCart = async(req,res) => {
    try{
        const userId = req.user?._id;
        const ProductId = req.params?.productId;
        const quantity = req.body.quantity;

        const cart = await cartModel.findOne({user: userId});
        if(!cart){
            return res.status(400).json({success: false, Messge: "This cart is not exist"});
        }
        const productexist = cart.products.find(p => p.productId?.toString() === ProductId);
        if(!productexist){
            return res.status(404).json({success:false, Message: "This product is not exist"});
        }
        productexist.quantity = quantity;
        await cart.save();
        const populatecart = await cart.populate('products.productId', 'title price image');
        return res.status(200).json({success:true, populatecart});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Updation cart failed"});

    }
}

const getcart = async(req,res) => {
    try{
        const userId = req.user?._id;
        const getCart = await cartModel.findOne({user: userId}).populate('products.productId','title price image');
        return res.status(200).json(getCart);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! getting cart failed"});
    }
}

module.exports = {addCart,RemoveFromCart, updateCart, getcart};