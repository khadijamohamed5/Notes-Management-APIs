import express from "express";  // --> "type": "module" 
import { connectDB } from './DB/connection.js'
import { userRouter , noteRouter } from "./module/index.js";


const app = express()
const port = 3000


app.use(express.json()) // parse ll data from row json (body)

await connectDB()
app.use('/users', userRouter)
app.use('/notes', noteRouter)


app.listen(port, ()=>{
    console.log(`run on port ${port}`)
})