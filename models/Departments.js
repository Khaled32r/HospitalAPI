import mongoose from "mongoose";
    const departmentSchema= new mongoose.Schema({
        name: {
            type:String,
            required:true
        },
        image:String,
        description:String,
        
    })

const departments=mongoose.model("Departments",departmentSchema);
    export default departments;