// // const mongoose = require("mongoose")

// // const VehicleSchema = new mongoose.Schema({
// //     plateNumber:{type:String, required:true, unique:true, uppercase:true, trim:true},
// //     ownerName :String,
// //     vehicleType:{type:String, enum :["car", "truck", "bike","bus","other"], default: "car"},
// //     tagId:String,
// //     createdAt : {type:Date, default:Date.now}
// // })

// // VehicleSchema.index({plateNumber:1});

// // module.exports= mongoose.model('Vehicle', VehicleSchema)

// const mongoose = require("mongoose");

// const VehicleSchema = new mongoose.Schema({
//   plateNumber: {
//     type: String,
//     required: [true, "Plate number is required"],
//     unique: true,
//     uppercase: true,
//     trim: true,
//   },
//   ownerName: {
//     type: String,
//     required: [true, "Owner name is required"],
//   },
//   vehicleType: {
//     type: String,
//     enum: ["car", "truck", "bike", "bus"],
//     default: "car",
//   },
//   iotDevice: {
//     tagId: {
//       // This is the tagId
//       type: String,
//       // unique: true, // Unique index
//       sparse: true, // Allows multiple null values but unique if not null
//     },
//     deviceType: { type: String },
//     firmwareVersion: { type: String },
//     lastSignal: { type: Date },
//     signalStrength: { type: Number },
//     balance: { type: Number, default: 0 }, // Prepaid balance for toll
//   },
//   active: {
//     type: Boolean,
//     default: false,
//   },
//   homeTown: {
//     type: { type: String, enum: ["Point"], default: "Point" },
//     coordinates: { type: [Number], required: true }, // [lng, lat]
//   },
//   tollHistory: [
//     {
//       boothId: { type: mongoose.Schema.Types.ObjectId, red: "ToolBooth" },
//       passedAt: { type: Date, default: Date.now },
//       amount: { type: Number, default: 0 },
//     },
//   ],
//   createdAt: { type: Date, default: Date.now },
// });

// // VehicleSchema.index({ tagId: 1 });

// // VehicleSchema.index({ plateNumber: 1 });
// // VehicleSchema.index(
// //   { "iotDevice.tagId": 1 },
// //   { unique: true, sparse: true }
// // );
// // VehicleSchema.index({ "iotDevice.homeTown": "2dsphere" });
// VehicleSchema.index({ homeTown: "2dsphere" });

// module.exports = mongoose.model("Vehicle", VehicleSchema);
 

const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({
  plateNumber: {
    type: String,
    required: [true, "Plate number is required"],
    // unique: true,
    uppercase: true,
    trim: true,
  },
  ownerName: {
    type: String,
    required: [true, "Owner name is required"],
  },
  vehicleType: {
    type: String,
    enum: ["car", "truck", "bike", "bus"],
    default: "car",
  },
    homeTown: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number] // [lng, lat]
      },
    },
 iotDevice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VehicleIot' // This links to a document in the 'VehicleIot' collection
  },
  tollHistory: [
    {
      boothId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TollBooth" 
      },
      passedAt: { type: Date, default: Date.now },
      amount: { type: Number, default: 0 },
      status: { type: String } 
    },
  ],
}, { timestamps: true });

// --- CONSOLIDATED INDEXES ---
VehicleSchema.index({ plateNumber: 1 }, { unique: true });
VehicleSchema.index({ homeTown: "2dsphere" });


module.exports = mongoose.model("Vehicle", VehicleSchema);