import express, { json } from "express";
import  jwt  from "jsonwebtoken";
import User from "../models/UserSchema.js"
import bcrypt from "bcryptjs";

const router=express.Router();

router.post("/register",async(req,res)=>{
    const {name,email,password,role="user"}= req.body

    if (!email||!password||!name) {
        return res.status(400).json({message:"All fields are required"}
    )}

    const userExist=await User.findOne({email})

    if (userExist) {
        return res.status(400).json({message:"User already exists"})
    }

    const hashedPassword=await bcrypt.hash(password,10)

    const newUser=await User.create({name,email,password:hashedPassword,role})

    let token=jwt.sign({email,id:newUser._id,role:newUser.role},process.env.SECRET_KEY,{expiresIn:"1w"})
    
    const { password: _, ...user } = newUser.toObject();
    return res.status(201).json({message:"user registerd successfully",token,user})
})

router.post("/login",async(req,res)=>{

    const {email,password}=req.body

    if (!email||!password) {
        return res.status(400).send({message:"email and password is requaired"})
    }

    const user=await User.findOne({email})

    if(!user){
        return res.status(400).send({message:"invalid credentials"})
    }

    const match =await bcrypt.compare(password,user.password)
    
    if(!match){
    return res.status(400).send({message:"invalid credentials"})
    }
    
    const token=jwt.sign({id:user._id,role:user.role},process.env.SECRET_KEY,{expiresIn:"1w"})

    const { password: _, ...suser } = user.toObject();
    return res.status(201).json({message:"user login successfully",token,suser})
})
export default router