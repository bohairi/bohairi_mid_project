const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email : {
        require : true,
        type : String,
        lowercase: true,
        unique : true
    },
    password : {
        type : String,
        require : true
    }
})

const userModel = mongoose.model("users",userSchema)
module.exports = userModel