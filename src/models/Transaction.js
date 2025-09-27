const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicle",
    default: null, // Can be null if vehicle is not registered
  },
  boothId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TollBooth",
    required: true,
  },
  tagId: { // Log the tagId used for the transaction
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: [
      "paid",
      "insufficient_balance",
      "hometown_exempt",
      "tag_inactive",
      "vehicle_not_registered",
    ],
    required: true,
  },
  challanGenerated: {
    type: Boolean,
    default: false,
  },
  // user report/flag/dispute
  disputeStatus: {
    type: String,
    enum: [null, "PENDING", "RESOLVED","DENIED"],
    default: null,
  }
}, { timestamps: true });

module.exports = mongoose.model("Transaction", TransactionSchema);