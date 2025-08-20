const Transaction = require("../models/Transaction");

/**
 * @desc    Get all transactions
 * @route   GET /api/transactions
 */
const getTransactions = async (req, res) => {
    try {
        // Find all transactions, populate the linked vehicle and booth, and sort by most recent
        const transactions = await Transaction.find()
            .populate('vehicleId', 'plateNumber ownerName') // Get plateNumber and ownerName from Vehicle model
            .populate('boothId', 'name boothId') // Get name and boothId from TollBooth model
            .sort({ createdAt: -1 }); // Show most recent first

        res.status(200).json(transactions);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
};

module.exports = {
    getTransactions,
};