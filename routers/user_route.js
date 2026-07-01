const express = require("express")
const router = express.Router();
const userModel = require("../models/user_model")
const mongoose = require("mongoose")
//postUser 
router.post("/", (req, res) => {
    const newUser = new userModel({
        email: req.body.email,
        password: req.body.password
    });
    newUser.save().then((user) => {
        if (!user) {
            res.status(500).json({
                success: "false"
            })
        }
        else {
            res.status(201).json({
                success: "true",
                message: "user has been created"
            })
        }
    }).catch((err) => {
        res.status(500).json(err)
    })
});

//getUer
router.get("/", async (req, res) => {
    const usersList = await userModel.find();
    if (!usersList) {
        res.status(404).json({
            success: "false",
            message: "there is no users"
        })
    }
    else {
        res.status(200).send(usersList)
    }
});

//getUserById
router.get("/:id", async (req,res)=>{
    const isVal = mongoose.isValidObjectId(req.params.id);
    if (!isVal) {
        res.status(500).json({ message: "not valid id" })
    }
    else{
        const UserWhithId = await userModel.findById(req.params.id)
        if (!UserWhithId) {
        res.status(404).json({
            success: "false",
            message: "there is no user"
        })
    }
    else {
        res.status(200).send(UserWhithId)
    }
    }
})

//putUser
router.put("/:id", async (req, res) => {
    const isVal = mongoose.isValidObjectId(req.params.id);
    if (!isVal) {
        res.status(500).json({ message: "not valid id" })
    }
    else {
        const userAfterUpdate = await userModel.findByIdAndUpdate(req.params.id,
            {
                email: req.body.email,
                password: req.body.password
            }
        )
        if(!userAfterUpdate){
            res.status(500).json({
                success: "false"
            })
        }
        else {
            res.status(200).json({
                success: "true",
                message: "user has been updated"
            })
        }
    }
});

//deletUser
router.delete("/:id", async (req,res)=>{
const isVal = mongoose.isValidObjectId(req.params.id);
    if (!isVal) {
        res.status(500).json({ message: "not valid id" })
    }
    else {
        const userAfterDelete = await userModel.findByIdAndDelete(req.params.id)
        if(!userAfterDelete){
            res.status(500).json({
                success: "false"
            })
        }
        else {
            res.status(200).json({
                success: "true",
                message: "user has been deleted"
            })
        }
    }
})
module.exports = router
