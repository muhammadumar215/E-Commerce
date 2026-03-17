const mongoose = require("mongoose");

const AddressScheema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"userLogin",
        require: true
    },
    fullname:{
        type: String,
        require: true
    },
    phoneNumber:{
        type: String,
        require: true
    },
    city:{
        type: String,
        require: true
    },
    streetAddress:{
        type: String,
        require: true
    },
    postalcode:{
        type: String,
        require: true
    }
    
});

const AddressModel = mongoose.model("AddressModel", AddressScheema);
module.exports = AddressModel;