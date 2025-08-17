const express=require("express");
const cors=require("cors");

const app=express();
app.use(cors())
app.get("/message",(req,res)=>{
    const header=req.headers.path;
    console.log("Requested at"+new Date() +"from"+header);
    res.json({
        message:"hello world"
    })
})
app.listen(5000);