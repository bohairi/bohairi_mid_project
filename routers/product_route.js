const express = require("express")
const router = express.Router()
const productModel = require("../models/product_model");
const { route } = require("./user_route");
const mongoose = require("mongoose")

//post
router.post("/", (req,res)=>{
    const newProduct = new productModel({
        name : req.body.name,
        description : req.body.description,
        image : req.body.image,
        images : req.body.images,
        category : req.body.category
    });
    newProduct.save().then((product)=>{
        if(!product){
            res.status(404).json({
                message : "there is no product"
            })
        }
        else{
            res.status(201).json({
                success : "true",
                message : "product has been created"
            })
        }
    }).catch((err)=>{
        res.status(500).json("there is error: " + err)
    })
})

//get 
router.get("/", async (req,res)=>{
    const productsList = await productModel.find().populate("category");
    if(!productsList){
        res.status(404).json({
            success : "false",
            message : "there is no product"
        })
    }
    else{
        res.status(200).json(productsList)
    }
})

//get by id
router.get("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            success : "false",
            message : "something wrong in ID"
        })
    }
    else{
        const targetProduct = await productModel.findById(req.params.id) 
        if (!targetProduct) {
        res.status(404).json({
            success: "false",
            message: "there is no product"
        })
    }
    else {
        res.status(200).send(targetProduct)
    }
    }
})

//put 
router.put("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            success : "false",
            message : "something wrong in ID"
        })
    }
    else{
        const targetProduct = await productModel.findByIdAndUpdate(req.params.id,{
        name : req.body.name,
        description : req.body.description,
        image : req.body.image
    })
    if (!targetProduct) {
        res.status(404).json({
            success: "false",
            message: "there is no product"
        })
    }
    else {
        res.status(200).json({
            success : "true",
            message : "product has been updated"
        })
    }
    }
})

//delete 
router.delete("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            success : "false",
            message : "something wrong in ID"
        })
    }
    else{
        const targetProduct = await productModel.findByIdAndDelete(req.params.id)
        if (!targetProduct) {
        res.status(404).json({
            success: "false",
            message: "there is no product"
        })
    }
    else {
        res.status(200).json({
            success : "true",
            message : "product has been deleted"
        })
    }
    }
})

module.exports = router