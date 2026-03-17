const express = require("express")
const Route = express.Router();
const  VerifyAccessToken = require('../middlewares/varifyAccesstoken');
const {addCart,RemoveFromCart,updateCart,getcart} = require("../Controller/cartController");

Route.get('/cart' ,VerifyAccessToken ,getcart);
Route.post('/add-to-cart/:productId',VerifyAccessToken ,addCart);
Route.put('/update-cart/:productId', VerifyAccessToken ,updateCart);
Route.delete('/remove-to-cart/:productId', VerifyAccessToken ,RemoveFromCart);

module.exports = Route;
