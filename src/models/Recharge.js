// models/Recharge.js

const mongoose = require("mongoose");

const RechargeSchema = new mongoose.Schema(
  {
    // A reference to the IoT device that is being recharged
    iotDevice: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VehicleIot",
      required: true,
    },

    // The amount of money added
    amount: {
      type: Number,
      required: true,
    },

    // Status of the recharge transaction
    status: {
      type: String,
      enum: ["completed", "pending", "failed"],
      default: "completed",
    },

    // Optional: You can add more details like payment method
    paymentMethod: {
      type: String,
      enum: ["credit_card", "upi", "net_banking", "other"],
    },

    // Optional: Store the transaction ID from your payment gateway
    paymentGatewayId: {
      type: String,
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("Recharge", RechargeSchema);