const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        require: true
    },
    email:{
        type: String,
        unique: true,
        requrie: true
    },
    password:{
        type: String,
        require: true
    },
    role:{
        type:String,
        enum:['user', 'admin'],
        default: "user"
    }
});

const userModel = mongoose.model('UserLogin', UserSchema);
module.exports = userModel;