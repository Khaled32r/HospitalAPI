import express from "express";
import Doctor from "../models/DoctorSchema.js"
import mongoose from "mongoose"
import multer from "multer";

const router=express.Router();


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {
        const ext =file.originalname.split(".").pop()
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + '.' + ext)
    }
})
const upload = multer({ storage: storage })


router.post('/addDoctor',upload.single('image'), async(req,res)=>{
    try {
        const {name,specialty,description,experienceYears}=req.body;
        
        const image=req.file? req.file.fieldname :null

        if (!name||!specialty||!description||!experienceYears){
            return res.status(400).json({message:"all faids are requaire!"})
        }
        
        const newDoctor=new Doctor({name,specialty,image:req.file?.filename,description,experienceYears})
        
        const savedDoctor=await newDoctor.save()
        
        res.status(201).json(savedDoctor);
    } catch (error) {
        return res.status(400).json({message:`somthing error(\t${error}\t\t)`})
    }


})

router.get('/all',async(req,res)=>{
    const Doctors=await Doctor.find()
    res.json(Doctors)
})

router.get("/count", async (_, res) => {
    try {
        const count = await Doctor.countDocuments();
        res.status(200).json({ count });
    } catch (error) {
        res.status(400).json({ message: "something error!" });
    }
})

router.get("/bySpecialty/:specialty",async(req,res)=>{

    try {
        const {specialty}=req.params
        const doctors=await Doctor.find({
            specialty:{$regex:new RegExp(specialty,'i')}
        })

        res.status(200).json(doctors)
    } catch (error) {
        res.status(400).json({ message: "something error!",error });

    }
})

router.get('/:id',async(req,res)=>{
    try {
        const { id } = req.params


        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid doctor id" })
        }

        const doctor = await Doctor.findById(id)

        if(!doctor){
            return res.status(404).json({message:"doctor not found!"})
        }

        return res.status(200).json(doctor)
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message })
    }
})

export default router; 