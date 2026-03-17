const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    title:{
        type: String,
        require: true
    },
    description:{
        type: String,
        require: true
    },
    price:{
        type: String,
        require: true
    },
    images:{
        type: [String], // we will store filename
        require: true
    }
}, {timestamps: true});

const ProductModel = mongoose.model('Product', ProductSchema);
module.exports = ProductModel;