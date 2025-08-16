const mongoose = require("mongoose");

const TollBoothSchema = new mongoose.Schema({
  boothId: { // Human-readable unique identifier
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },
  name: {
    type: String,
    required: true,
  },
  location: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
  tollAmount: {
    type: Number,
    required: [true, "Toll amount is required"],
    default: 50,
  },
}, { timestamps: true });

TollBoothSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("TollBooth", TollBoothSchema);