const { json } = require('express');
const productModel = require('../Models/ProductModel');

const getAllProduct = async (req,res) => {
    try{
        const products = await productModel.find();
        return res.status(200).json(products);
    }
    catch(err){
         console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Getting all Products failed"})
    }
}

const getproduct = async(req,res) => {
    try{
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success:false, Message: "Invalid, Request id is missing"})
        }
        const findProduct = await productModel.findById(id);
        if(!findProduct){
            return res.status(400).json({success:false, Message: "This product is not exist"});
        }
        return res.status(201).json(findProduct);

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Get one Product failed"})
    }
}

const addProduct = async(req,res) => {
    try{
        if(req.user.role !== 'admin'){
            return res.status(403).json({success: false, Message: "Access Denied"});
        }
        const {title, description, price} = req.body;
        if(!title || !description || !price ){
            return res.status(400).json({success: false, Message: "Please enter all the values"});
        }
        if(!req.files){
            return res.status(400).json({success:false, Message: "Image is required"});
        }
        const imageUrls = req.files.map(file => file.filename);
        const product = await productModel.create({
            title: title,
            description: description,
            price: price,
            images: imageUrls
        });
        return res.status(200).json(product);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Add Product failed"});
    }
}


const editProduct = async(req,res) => {
    try{
        const {id} = req.params;
        const {title, description,price,oldImages} = req.body;
        const productExist = await productModel.findById(id);
        if(!productExist){
            return res.status(404).json({success: false, Message: "Opps! This is product is not exist"});
        }
        // start with old images
        let images = oldImages? JSON.parse(oldImages) : [];
        // append new append images
        if(req.files && req.files.length>0){
            const newImages = req.files.map(file => file.filename);
            images.push(newImages);
        }
        productExist.title = title;
        productExist.description = description;
        productExist.price = price;
        productExist.images = images;
        await productExist.save();
        return res.status(200).json(productExist);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Updation failed"});
    }
}

const deleteProduct = async (req,res) => {
    try{
        const {id} = req.params;
        const productDelete = await productModel.findByIdAndDelete(id);
        if(!productDelete){
            return res.status(404).json({success: false, Message: "This product is not exist"});
        }
        return res.status(200).json({success: true, Message: 'Product deleted successfully'});  
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success: false, Message: "Opps! Product Deletion failed"});
    }
} 

module.exports = {getAllProduct,getproduct,addProduct, editProduct, deleteProduct};