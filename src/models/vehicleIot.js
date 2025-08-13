// const mongoose = require("mongoose");

// const VehicleSchema = new mongoose.Schema({
//   plateNumber: {
//     type: String,
//     required: true,
//     unique: true,
//     uppercase: true,
//     trim: true
//   },
//   ownerName: {
//     type: String,
//     trim: true
//   },
//   vehicleType: {
//     type: String,
//     enum: ["car", "truck", "bike", "bus", "other"],
//     default: "car"
//   },
//   tagId: {
//     type: String,
//     unique: true,
//     sparse: true 
//   },
//   iotDevice: {
//     deviceId: { type: String },     
//     deviceType: { type: String },  
//     firmwareVersion: { type: String },
//     lastSignal: { type: Date },     
//     signalStrength: { type: Number } ,

//     homeTown:{
//         type:{type:String, enum:['Point'], default:"Point"},
//         coordinate:{type:[Number], required:true}
//     }
//   },
//   lastSeen: {
//     type: Date,
//     default: null
//   },
//   tollHistory: [
//     {
//       boothId: { type: mongoose.Schema.Types.ObjectId, ref: "TollBooth" },
//       passedAt: { type: Date, default: Date.now },
//       amount: { type: Number, default: 0 }
//     }
//   ],
//   createdAt: { type: Date, default: Date.now }
// });

// VehicleSchema.index({ plateNumber: 1 });
// // For geospatial IoT location data (if needed in the future)
// // VehicleSchema.index({ "iotDevice.location": "2dsphere" });

// module.exports = mongoose.model("Vehicle", VehicleSchema);

// testing

const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({
  plateNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  ownerName: String,
  vehicleType: {
    type: String,
    enum: ["car", "truck", "bike", "bus", "other"],
    default: "car"
  },
  tagId: {
    type: String,
    unique: true,
    sparse: true 
  },
  iotDevice: {
    deviceId: { type: String },     
    deviceType: { type: String }  
  },
  createdAt: { type: Date, default: Date.now }
});

VehicleSchema.index({ plateNumber: 1 });

module.exports = mongoose.model("Vehicle", VehicleSchema);
