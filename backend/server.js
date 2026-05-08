const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);

const express=require('express')
require('./connection')           //import
var cors=require('cors');
const User = require('./model/User');
const Donor = require('./model/Donor');
const Request=require('./model/Request')

const app=express()

app.use(express.json())       //middleware
app.use(cors())

app.get("/",(req,res)=>{
    res.send("Api running")     //api
})
//user
app.post("/signup",async(req,res)=>{
    const user=new User(req.body)      //signup
    await user.save()
    res.send("Signup Successfull")
})

app.post("/login",async(req,res)=>{
    const{Email,Password}=req.body
    const user=await User.findOne({Email,Password})  //login
if(!user){
    return res.send("Invalid Details")
}
res.json(user)
})

//donor
app.get("/donors",async(req,res)=>{
    const donors =new Donor.find()    //get
    res.json(donors)
})

app.post("/donor",async(req,res)=>{
    const donor=new Donor(req.body)    //add
    await donor.save()
    res.send("Donor Added")
})

//request
app.post("/request",async(req,res)=>{
    const request=new Request(req.body)        //add
    await request.save()          
    res.send("Request Submitted")
})

app.get("/request",async(req,res)=>{
    const requests= await Request.find()
    res.json(requests)
})
app.listen(5000,()=>{
    console.log("Server is running on http://localhost:5000")    //port setting
})