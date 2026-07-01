const mongoose = require("mongoose")
require("dotenv").config()
const connect_db = async ()=>{
    try{
       await mongoose.connect(process.env.MONGO_URL)
       console.log("connect to database")
    }
    catch(err){
        console.error("error in connect: " + err)
    }
}

module.exports = connect_db