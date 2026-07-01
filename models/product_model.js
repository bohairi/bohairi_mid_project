const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    name : {
        type : String,
        required : true,
        unique : true
    },
    description : {
        type : String,
        required : true
    },
    image : {
        type : String,
        required : true
    },
    images : [{type : String, required : true}],
    category : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "category"
    },
    numberInStock : {
        type : Number,
        default : 0,
        min : 0,
        max : 20
    },
    price : {
        type : Number,
        default : 0
    },
    date : {
        type : Date,
        default : Date.now()
    }
})

const productModel = mongoose.model("Products", productSchema)
module.exports = productModel