const mongoose = require('mongoose');

const reviewScheema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserLogin",
        required:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },
    stars:{
        type: Number,
        min:1,
        max:5
    },
    comment:{
        type: String,
    }
},{timestamps:true});

const reviewModel = mongoose.model("Review", reviewScheema);
module.exports = reviewModel;