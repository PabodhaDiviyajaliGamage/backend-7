import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";

const app = express()

app.use(express.json())

app.use(
    (req,res,next)=>{
       let token = req.header("Authorization")
       if(token != null){
        token= token.replace("Bearer ","")
        console.log(token)
        jwt.verify(token,"jwt-secret",
            (err, decoded)=>{
                if(decoded == null){
                    res.json({
                        message: "Invalid token please login agin"
                    })
                    return
                }
                else{
                    console.log(decoded)
                    req.user = decoded
                }

        })
       }

       next()
    }
)

const conectionstring = "mongodb+srv://admin:123abc@cluster0.evifw4j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(conectionstring).then(
    ()=>{
        console.log("Database connected")
    }
).catch(
    ()=>{
        console.log("Database connected falied")
    }
)

app.use("/students",studentRouter)
app.use("/user", userRouter)
app.use("/product", productRouter)



 
app.listen(5000, 
    ()=>{
        console.log("server is started")
        console.log("Thank you")
    }
)
