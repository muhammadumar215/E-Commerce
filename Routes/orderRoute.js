const express = require("express");
const Route = express.Router();
const  VerifyAccessToken = require('../middlewares/varifyAccesstoken');
const checkRole = require('../middlewares/varifyadmin');
const {placeOrder,getAllOrders,getSingleOrderDetails,deleteorder,updateStatus,GettingSales,getsingleuserallorders,cancellOrder} = require("../Controller/orderController");

Route.post('/placeorder', VerifyAccessToken,placeOrder);
Route.get('/userorderdetail/:id', VerifyAccessToken,checkRole("admin"),getSingleOrderDetails);
Route.get('/getallorder',  VerifyAccessToken,checkRole('admin'),getAllOrders);
Route.delete('/deleteorder/:id',  VerifyAccessToken, checkRole("admin"), deleteorder);
Route.post("/updatestatus/:id",  VerifyAccessToken, checkRole("admin"), updateStatus);
Route.get('/get-sales', VerifyAccessToken,checkRole('admin'),GettingSales);
Route.get('/get-order-history', VerifyAccessToken,getsingleuserallorders);
Route.get('/orderdetail/:id', VerifyAccessToken,getSingleOrderDetails);
Route.post('/user-cancell-order/:id', VerifyAccessToken,cancellOrder)

module.exports = Route;