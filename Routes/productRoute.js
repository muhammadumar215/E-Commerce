const express = require("express");
const ProductRoute = express.Router();
const  VerifyAccessToken = require('../middlewares/varifyAccesstoken');
const checkRole = require('../middlewares/varifyadmin');
const upload = require("../middlewares/imagehandling");
const {getAllProduct,getproduct,addProduct,editProduct,deleteProduct} = require('../Controller/productController');

ProductRoute.get('/products', VerifyAccessToken, getAllProduct);
ProductRoute.get('/getoneproduct/:id', VerifyAccessToken, getproduct);
ProductRoute.post('/addproduct',  VerifyAccessToken, checkRole("admin") ,upload.array("images", 6) ,addProduct);
ProductRoute.put('/editproduct/:id',  VerifyAccessToken, checkRole("admin") ,upload.array("images", 6) ,editProduct);
ProductRoute.delete('/deleteproduct/:id',  VerifyAccessToken, checkRole("admin") ,deleteProduct);



module.exports = ProductRoute;