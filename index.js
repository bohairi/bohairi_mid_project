const express = require("express")
const app = express()
const connect_db = require("./config/db")
const user_router = require("./routers/user_route")
const product_router = require("./routers/product_route")
const category_router = require("./routers/category_route")
const schedule_router = require("./routers/schedule_route")
require("dotenv").config()
const api = process.env.API_URL
connect_db();
//middelware 
app.use(express.json());

app.use(`${api}/users`, user_router)
app.use(`${api}/products`, product_router)
app.use(`${api}/categories`, category_router)
app.use(`${api}/schedules`, schedule_router)
const port = 3000;
app.listen(port,()=>{
    console.log("server is running")
})