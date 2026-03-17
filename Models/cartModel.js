const mongoose = require("mongoose");

const cartScheema = new mongoose.Schema({
    user:{ // firld name
        type: mongoose.Schema.Types.ObjectId,
        ref:"UserLogin",
        require: "true"
    },
    products:[ 
        {
        productId: { // field name
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product', // collection name
            require: true
        },
        quantity:{
            type: Number,
            require: true
        }
    }
    ]
});

const CartModel = mongoose.model('Cart', cartScheema);
module.exports = CartModel;

//.populate(path, select)
//path → the field name in your schema that stores the ObjectId
//select → which fields you want to fetch from the related collection
// .populate("user", "username email")
// .populate("products.productId"); 