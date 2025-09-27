// const Transaction = require("../models/Transaction");

// /**
//  * @desc    Get all transactions
//  * @route   GET /api/transactions
//  */
// const getTransactions = async (req, res) => {
//     try {
//         // Find all transactions, populate the linked vehicle and booth, and sort by most recent
//         const transactions = await Transaction.find()
//             .populate('vehicleId', 'plateNumber ownerName') // Get plateNumber and ownerName from Vehicle model
//             .populate('boothId', 'name boothId') // Get name and boothId from TollBooth model
//             .sort({ createdAt: -1 }); // Show most recent first

//         res.status(200).json(transactions);
//     } catch (error) {
//         console.error(error.message);
//         res.status(500).send("Server Error");
//     }
// };

// module.exports = {
//     getTransactions,
// };

const Transaction = require("../models/Transaction");
const Dispute = require("../models/Dispute"); // You'll need to import the Dispute model

/**
 * @desc    Get all transactions
 * @route   GET /api/transactions
 */
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('vehicleId', 'plateNumber ownerName')
      .populate('boothId', 'name boothId')
      .sort({ createdAt: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

/**
 * @desc    Get all transactions for a specific vehicle
 * @route   GET /api/transactions/vehicle/:vehicleId
 * ADDITION #1: This function is needed to fix the 404 error on your user dashboard.
 */
const getTransactionsByVehicle = async (req, res) => {
  try {
    const transactions = await Transaction.find({ vehicleId: req.params.vehicleId })
      .sort({ createdAt: -1 })
      .populate('boothId', 'name');

    res.status(200).json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

/**
 * @desc    Allows a user to report a transaction
 * @route   POST /api/transactions/:id/report
 * ADDITION #2: This function handles the 'Report Issue' button submission.
 */
const reportTransaction = async (req, res) => {
  try {
    const { reason } = req.body;
    const { id: transactionId } = req.params;

    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found." });
    }
    const existingDispute = await Dispute.findOne({ transactionId });
    if (existingDispute) {
      return res.status(409).json({ message: "This transaction has already been reported." });
    }
    
    transaction.disputeStatus = 'PENDING';
    await transaction.save();
    
    await Dispute.create({ transactionId, reason });
    
    res.status(201).json({ message: "Report submitted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// Export all three functions
module.exports = {
  getTransactions,
  getTransactionsByVehicle,
  reportTransaction,
};