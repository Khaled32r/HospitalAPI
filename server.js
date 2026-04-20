import express from "express";
import dotenv from "dotenv";
import cors from "cors"

import connectDB from "./config/db.js";

import User from "./routes/user.js"
import Doctor from "./routes/doctor.js";
import Appointment from "./routes/appointment.js"
import Departments from "./routes/departments.js"





const app=express();
const PORT=process.env.PORT||8000;
dotenv.config();
app.use(express.json());
app.use(cors());
app.use("/uploads",express.static("uploads"))



app.use("/user",User);
app.use("/doctor",Doctor);
app.use("/appoint",Appointment);
app.use("/dept",Departments);




connectDB()
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})