const mongoose = require('mongoose');

function connnectToDB(){
    mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log("Connected to MongoDB");
    }).catch(err => console.log("mongodb connection error:", err))
}

module.exports = connnectToDB;  //export the function to be used in other files