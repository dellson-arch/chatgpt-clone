const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
   password:{
        type:String,
        required:true
    },
 }, {
    timestamps:true //iska matlab tumne user , email , password wagera kab create kiye the kitne time pe craete kiye the un sab ka likha chokha rakhta hai
})

const userModel = mongoose.model("user" , userSchema)

module.exports = userModel 