import express from "express";
import Appointment from "../models/AppointmentSchema.js"
import auth from "../auth/Middleware.js"

const router=express.Router()

router.post("/Add",auth(),async(req,res)=>{
    const {doctor,date,reason}=req.body

    if(!doctor||!date||!reason){
        res.status(400).json({message:"missing fiels!"})
    }

    const appointment=await Appointment.create({user:req.user.id,doctor,date,reason})

    res.status(201).json(appointment);
})

router.get("/show",auth(),async(req,res)=>{
    const appointments=await Appointment.find({user:req.user.id}).populate("doctor")
    res.status(201).json(appointments);
})

router.delete("/remov/:id",auth(),async(req,res)=>{
    try {
    const {id} =req.params
    const appointment=await Appointment.findByIdAndDelete(id)
    if (!appointment) {
        res.status(400).json({message:"appointment not found"})
    }
    res.status(201).json({message:"appointment deleted successfully"})

    } catch (error) {
        res.status(500).json({message:`server error \t ${error}\t!`})
    }
})


export default router;