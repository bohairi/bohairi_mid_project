const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")
const scheduleModel = require("../models/schedule_model")

//get
router.get("/",async (req,res)=>{
    const schedulesList = await scheduleModel.find();
    if(!schedulesList){
        res.status(404).json({
            message : "there is no schedules"
        })
    }
    else{
        res.status(200).json(schedulesList)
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
        const targetSchedule = await scheduleModel.findById(req.params.id)
        if(!targetSchedule){
            res.status(404).json({
                success : "false",
                message : "there is no schedule"
            })
        }
        else{
            res.status(200).send(targetSchedule)
        }
    }
})

//post 
router.post("/",(req,res)=>{
    const newSchedule = new scheduleModel({
        days : req.body.day,
        time : req.body.time
    });
    newSchedule.save().then((schedule)=>{
        if(!schedule){
            res.status(500).json({
                success : "false",
                message : "something wrong in schedule"
            })
        }
        else{
            res.status(201).json({
                success : "true",
                message : "schedule has been created"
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
        const targetSchedule = await scheduleModel.findByIdAndUpdate(req.params.id,{
            days : req.body.day,
        time : req.body.time
        });
        if(!targetSchedule){
            res.status(404).json({
                success : "false",
                message : "there is no schedule"
            })
        }
        else{
            res.status(200).json({
                success : "true",
                message : "schedule has been updated"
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
        const targetSchedule = await scheduleModel.findByIdAndDelete(req.params.id);
        if(!targetSchedule){
            res.status(404).json({
                success : "false",
                message : "there is no schedule"
            })
        }
        else{
            res.status(200).json({
                success : "true",
                message : "schedule has been deleted"
            })
        }
    }
})
module.exports = router