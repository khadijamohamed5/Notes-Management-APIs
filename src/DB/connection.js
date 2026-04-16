import mongoose from "mongoose";

export function connectDB(){
    mongoose.connect(process.env.DB_URI + '/mymongo')
    .then(()=>{
        console.log(" DB connected successfully")
    })
    .catch((error)=>{
        console.log(" fail to connect to DB")
    })
}
