const express = require("express");
const Route = express.Router();
const {RegisterUser,LoginUser, RefreshToken, LogOut} = require('../Controller/loginController');
const {RegisterAuthantication,loginAuthantication} = require('../middlewares/loginAuthantication');
const VerifyRefreshToken = require('../middlewares/VerifyRefreshToken');

Route.post('/Register', RegisterAuthantication,RegisterUser);
Route.post('/login', loginAuthantication,LoginUser);
Route.post('/refresh-token', VerifyRefreshToken, RefreshToken);
Route.post('/logout', LogOut);

module.exports = Route;