const mongoose=require('mongoose')


const todoSchema=new mongoose.Schema({
    task:{type:String,required:true,trim:true},
    isDone:{type:Boolean,default:false},
    userId:{type:mongoose.Types.ObjectId,ref:"User",required:true}
},{versionKey:false,timestamps:true})


const Todo=mongoose.model("Todo",todoSchema)

module.exports=Todo