const mongoose=require('mongoose')

var requestSchema=mongoose.Schema({
    Name:String,
    Age:Number,
    Email:String,
    Phone:Number,
    BloodType:String,
    Category:String,
    Units:Number,
    Status:{
        type:String,
        default:"pending"
    }
})
module.exports=mongoose.model("Request",requestSchema)