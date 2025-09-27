const express = require("express");
const router = express.Router();
// const { getTransactions } = require("../controllers/transactionController");

const {
  getTransactions,
  getTransactionsByVehicle,
  reportTransaction, 
} = require('../controllers/transactionController');


/**
 * @swagger
 * tags:
 *   - name: Transactions
 *     description: API for viewing toll transactions
 */

/**
 * @swagger
 * /api/transactions:
 *   get:
 *     summary: Returns the list of all transactions
 *     tags: [Transactions]
 *     responses:
 *       '200':
 *         description: A list of all transactions with populated vehicle and booth details
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 */

router.get("/", getTransactions);

// Route to get transactions for a specific vehicle (for user dashboard)
router.route('/vehicle/:vehicleId').get(getTransactionsByVehicle);

// Route for a user to report a specific transaction
router.route('/:id/report').post(reportTransaction); // <-- This is the new line that fixes the 404

module.exports = router;
