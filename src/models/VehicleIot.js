// models/VehicleIot.js

const mongoose = require("mongoose");

const VehicleIotSchema = new mongoose.Schema({
  tagId: {
    type: String,
    required: true,
  },
  balance: {
    type: Number,
    default: 0,
  },
  active: {
    type: Boolean,
    default: false,
  },

  // Add a reference back to the vehicle that owns this device
  ownerVehicle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
    required: true,
  }
}, { timestamps: true });

VehicleIotSchema.index({ tagId: 1 });

module.exports = mongoose.model("VehicleIot", VehicleIotSchema);