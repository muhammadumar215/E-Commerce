const express = require("express");
const Route = express.Router();
const {createPaymentIntent,stripeWebHook, refundOrder} = require('../Controller/PaymentController');
const VerifyAccessToken = require('../middlewares/varifyAccesstoken');

Route.post('/create-payment-intent', VerifyAccessToken , createPaymentIntent);
Route.post('/stripe-webhook',express.raw({type: "application/json"}),stripeWebHook);
Route.post('/refund-cancell-order/:id', VerifyAccessToken, refundOrder);
module.exports = Route;