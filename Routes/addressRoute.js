const express = require("express");
const  VerifyAccessToken = require("../middlewares/varifyAccesstoken");
const cartValidation = require("../middlewares/cartvalidation");
const Route = express.Router();
const {addAddress,getAddress} = require("../Controller/AddressController");

Route.post('/addaddress',  VerifyAccessToken, cartValidation, addAddress);
Route.get('/getaddress',  VerifyAccessToken, getAddress);

module.exports = Route;