const mongoose = require("mongoose");

const DisputeSchema = new mongoose.Schema({
  transactionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
    required: true,
    unique: true // A transaction can only be disputed once
  },
  userId: { // The user who raised the dispute
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  reason: {
    type: String,
    enum: ["DUPLICATE_CHARGE", "NOT_PRESENT"],
    required: true
  },
  userComment: {
    type: String,
    maxLength: 500
  },
  status: {
    type: String,
    enum: ["PENDING","APPROVED","DENIED"],
    default: "PENDING"
  },
  adminNotes: { // Notes from the admin who resolved it
    type: String
  },
  resolvedBy: { // The admin who resolved it
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin" // Assumes you have an Admin model
  }
}, { timestamps: true }); // createdAt will be the dispute filing date

module.exports = mongoose.model("Dispute", DisputeSchema);