const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")
const categoryModel = require("../models/category_model")

//get
router.get("/",async (req,res)=>{
    const categoriesList = await categoryModel.find();
    if(!categoriesList){
        res.status(404).json({
            message : "there is no catergories"
        })
    }
    else{
        res.status(200).json(categoriesList)
    }
})

//getById
router.get("/:id",async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            message : "there is something wrong in ID"
        })
    }
    else{
        const targetCategory = await categoryModel.findById(req.params.id)
        if(!targetCategory){
            res.status(404).json({
                success : "false",
                message : "there is no category"
            })
        }
        else{
            res.status(200).send(targetCategory)
        }
    }
})

//post 
router.post("/",(req,res)=>{
    const newCategory = new categoryModel({
        name : req.body.name,
        image : req.body.image
    });
    newCategory.save().then((category)=>{
        if(!category){
            res.status(500).json({
                success : "false",
                message : "something wrong in category"
            })
        }
        else{
            res.status(201).json({
                success : "true",
                message : "category has been created"
            })
        }
    }).catch((err)=>{
        res.status(500).json({
            message : "there is an error" + err
        })
    })
})

//put 
router.put("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            message : "there is something wrong in ID"
        })
    }
    else{
        const targetCategory = await categoryModel.findByIdAndUpdate(req.params.id,{
            name : req.body.name,
            image : req.body.image
        });
        if(!taregetCategory){
            res.status(404).json({
                success : "false",
                message : "there is no category"
            })
        }
        else{
            res.status(200).json({
                success : "true",
                message : "category has been updated"
            })
        }
    }});

//delete
router.delete("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id)
    if(!isVal){
        res.status(500).json({
            message : "there is something wrong in ID"
        })
    }
    else{
        const targetCategory = await categoryModel.findByIdAndDelete(req.params.id);
        if(!taregetCategory){
            res.status(404).json({
                success : "false",
                message : "there is no category"
            })
        }
        else{
            res.status(200).json({
                success : "true",
                message : "category has been deleted"
            })
        }
    }
})
module.exports = router