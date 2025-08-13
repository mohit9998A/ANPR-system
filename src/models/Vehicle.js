const mongoose = require("mongoose")

const VehicleSchema = new mongoose.Schema({
    plateNumber:{type:String, required:true, unique:true, uppercase:true, trim:true},
    ownerName :String,
    vehicleType:{type:String, enum :["car", "truck", "bike","bus","other"], default: "car"},
    tagId:String, 
    createdAt : {type:Date, default:Date.now}
})

VehicleSchema.index({plateNumber:1});

module.exports= mongoose.model('Vehicle', VehicleSchema)