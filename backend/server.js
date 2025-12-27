const express=require("express");
const mongoose=require("mongoose");
const User=require("./src/models/user");
const app=express();

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("created Successfully");
})

app.post("/user",async(req,res)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user);
})

app.put("/",(req,res)=>{
    res.send("Updated Successfully");
})

app.delete("/",(req,res)=>{
    res.send("Deleted Successfully");
})

app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/Srujana")
    .then(console.log("MongoDB Connected"))
    .catch(err=>console.log(err));
    console.log("Server Started at 5000");
});