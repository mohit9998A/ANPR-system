const express = require("express");
const router = express.Router();
const { getTransactions } = require("../controllers/transactionController");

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

module.exports = router;
