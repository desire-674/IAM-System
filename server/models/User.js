const mongoose=require("mongoose");

const UserSchema=new mongoose.Schema({

name:String,
email:String,
password:String,

role:{
type:String,
enum:["Admin","HR","Employee"],
default:"Employee"
},

status:{
type:String,
default:"Active"
}

});

module.exports=mongoose.model("User",UserSchema);