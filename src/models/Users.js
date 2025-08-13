const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name:String,
    email:{type:String, required:true, unique:true, lowercase:true},
    password:{type:String, required:true},
    role:{type:String, enum:['admin', 'operator', 'viewer'], default : 'viewer'},
    createdAt : {type:Date, default:Date.now}
})

module.exports= mongoose.model("User", UserSchema);