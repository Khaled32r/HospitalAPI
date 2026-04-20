import mongoose from "mongoose";

const connectDB=()=>{mongoose.connect(process.env.MONGO_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true,
        authSource: "admin"})
        .then(() => {
            console.log('✅MongoDB Connection Succeeded.')
        })
        .catch((err) => {
            console.log('❌Error in DB connection: ' + err)
        });}





export default connectDB