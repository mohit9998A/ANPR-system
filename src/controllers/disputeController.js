// // Filename: controllers/disputeController.js
// const Dispute = require("../models/Dispute");
// const Transaction = require("../models/Transaction");

// /**
//  * @desc    Allows a user to report a transaction
//  * @route   POST /api/transactions/:id/report
//  * @access  Public (for prototype)
//  */
// reportTransaction = async (req, res) => {
//   try {
//     const { reason, comment } = req.body;
//     const { id: transactionId } = req.params;

//     // --- Validation ---
//     const transaction = await Transaction.findById(transactionId);
//     if (!transaction) {
//       return res.status(404).json({ message: "Transaction not found." });
//     }
//     const existingDispute = await Dispute.findOne({ transactionId });
//     if (existingDispute) {
//       return res
//         .status(409)
//         .json({ message: "This transaction has already been reported." });
//     }

//     // --- Create Dispute ---
//     const dispute = await Dispute.create({
//       transactionId,
//       reason,
//       userComment: comment,
//       // We are omitting userId for the prototype as requested
//     });

//     // --- Update original transaction to show it's under review ---
//     // Note: You may need to add a 'disputeStatus' field to your TransactionSchema
//     transaction.disputeStatus = "PENDING";
//     await transaction.save();

//     res
//       .status(201)
//       .json({ message: "Report submitted successfully.", dispute });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// /**
//  * @desc    Allows an admin to get all disputes
//  * @route   GET /api/disputes
//  * @access  Public (for prototype, will be Admin only)
//  */
// getDisputes = async (req, res) => {
//   try {
//     // Allow filtering by status, e.g., /api/disputes?status=PENDING_REVIEW
//     const query = req.query.status ? { status: req.query.status } : {};

//     const disputes = await Dispute.find(query)
//       .populate({
//         path: "transactionId",
//         populate: { path: "vehicleId", select: "plateNumber" },
//       })
//       .sort({ createdAt: -1 }); // Show newest reports first

//     res.status(200).json(disputes);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };


// /**
//  * @desc    Allows an admin to resolve a dispute
//  * @route   POST /api/disputes/:id/resolve
//  * @access  Admin (prototype is public)
//  */
// resolveDispute = async (req, res) => {
//   try {
//     const { resolution, adminNotes } = req.body;
//     const { id: disputeId } = req.params;

//     // --- Validation ---
//     if (!resolution || !['APPROVED', 'DENIED'].includes(resolution)) {
//       return res.status(400).json({ message: 'A valid resolution is required.' });
//     }

//     const dispute = await Dispute.findById(disputeId);
//     if (!dispute) {
//       return res.status(404).json({ message: 'Dispute not found.' });
//     }
//     if (dispute.status !== 'PENDING') {
//       return res.status(409).json({ message: 'This dispute has already been resolved.' });
//     }

//     // --- Update the Dispute ---
//     dispute.status = resolution;
//     dispute.adminNotes = adminNotes;
//     // dispute.resolvedBy = req.admin.id; // In production, you'd add the admin's ID
//     await dispute.save();

//     // --- Update the Original Transaction ---
//     await Transaction.findByIdAndUpdate(dispute.transactionId, {
//       disputeStatus: resolution,
//     });

//     // --- Trigger Actions ---
//     if (resolution === 'APPROVED_REFUND') {
//       // TODO: Add logic here to integrate with your payment gateway and process the refund.
//       console.log(`REFUND PROCESSED for transaction: ${dispute.transactionId}`);
//     }

//     // TODO: Add logic here to send an email or push notification to the user with the result.
//     console.log(`Notification sent to user for dispute: ${dispute._id}`);

//     res.status(200).json({ message: 'Dispute resolved successfully.', dispute });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server Error' });
//   }
// };

// module.exports = {
//   reportTransaction,
//   getDisputes,
//   resolveDispute
// };

// Filename: controllers/disputeController.js
const Dispute = require("../models/Dispute");
const Transaction = require("../models/Transaction");

/**
 * @desc    Allows a user to report a transaction
 * @route   POST /api/transactions/:id/report
 * @access  Public (for prototype)
 */
reportTransaction = async (req, res) => {
  try {
    const { reason, comment } = req.body;
    const { id: transactionId } = req.params;

    // --- Validation ---
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    const existingDispute = await Dispute.findOne({ transactionId });
    if (existingDispute) {
      return res
        .status(409)
        .json({ message: "This transaction has already been reported." });
    }

    // --- Create Dispute ---
    const dispute = await Dispute.create({
      transactionId,
      reason,
      userComment: comment,
      status: "PENDING", // explicitly set
    });

    // --- Update original transaction ---
    transaction.disputeStatus = "PENDING";
    await transaction.save();

    res
      .status(201)
      .json({ message: "Report submitted successfully.", dispute });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * @desc    Allows an admin to get all disputes
 * @route   GET /api/disputes
 * @access  Public (for prototype, will be Admin only)
 */
getDisputes = async (req, res) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};

    const disputes = await Dispute.find(query)
      .populate({
        path: "transactionId",
        populate: { path: "vehicleId", select: "plateNumber" },
      })
      .sort({ createdAt: -1 });

    res.status(200).json(disputes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * @desc    Allows an admin to resolve a dispute
 * @route   POST /api/disputes/:id/resolve
 * @access  Admin (prototype is public)
 */
resolveDispute = async (req, res) => {
  try {
    const { resolution, adminNotes } = req.body;
    const { id: disputeId } = req.params;

    // --- Validation ---
    if (!resolution || !["RESOLVED", "DENIED"].includes(resolution)) {
      return res
        .status(400)
        .json({ message: "A valid resolution (RESOLVED or DENIED) is required." });
    }

    const dispute = await Dispute.findById(disputeId);
    if (!dispute) {
      return res.status(404).json({ message: "Dispute not found." });
    }
    if (dispute.status !== "PENDING") {
      return res
        .status(409)
        .json({ message: "This dispute has already been resolved." });
    }

    // --- Update the Dispute ---
    dispute.status = resolution;
    dispute.adminNotes = adminNotes;
    await dispute.save();

    // --- Update the Original Transaction ---
    await Transaction.findByIdAndUpdate(dispute.transactionId, {
      disputeStatus: resolution,
    });

    // --- Trigger Actions ---
    if (resolution === "RESOLVED") {
      // TODO: Add logic here to integrate with payment gateway and process refund
      console.log(`REFUND PROCESSED for transaction: ${dispute.transactionId}`);
    }

    console.log(`Notification sent to user for dispute: ${dispute._id}`);

    res
      .status(200)
      .json({ message: "Dispute resolved successfully.", dispute });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  reportTransaction,
  getDisputes,
  resolveDispute,
};
