const express = require("express");
const Route = express.Router();
const  VerifyAccessToken = require('../middlewares/varifyAccesstoken');
const {addRating,getReviews,CalculateAverageRating,ShowLinkConditions} = require('../Controller/ReviewController');


Route.post('/user-review-product/:id', VerifyAccessToken, addRating);
Route.post('/average-rating/:id', VerifyAccessToken ,CalculateAverageRating);
Route.get('/product-review/:id', VerifyAccessToken, getReviews);
Route.get('/show-link/:id', VerifyAccessToken, ShowLinkConditions);

module.exports = Route;