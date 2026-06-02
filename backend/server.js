import express from "express"
import bodyParser from "body-parser";
import productRoute from "./routes/product.route.js"
import cors from 'cors'

const app=express()
const port=3000;
// const cors = require("cors");
app.use(cors());  // This allows all origins, or configure it with specific domains


// app.use(bodyParser.urlencoded({ extended: false }))
app.use(express.json())

app.use("/products",productRoute)


app.listen(port,()=>{
    console.log("server running on port 3000");
    
})