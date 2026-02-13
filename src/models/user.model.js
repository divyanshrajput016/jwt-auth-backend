const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:String,
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:String
})

const user = mongoose.model("user",userSchema);

module.exports = user