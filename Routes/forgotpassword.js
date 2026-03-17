const express = require("express");
const Route = express.Router();
const {createOTP,verifyOTP,ResetPassword} = require('../Controller/OTPController');

Route.post('/forgotpassword',createOTP);
Route.post('/verifyotp',verifyOTP);
Route.post('/reset-password',ResetPassword);

module.exports = Route;