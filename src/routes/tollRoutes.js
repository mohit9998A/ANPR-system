const express = require("express");
const router = express.Router();
const { processToll } = require("../controllers/tollController");

/**
 * @swagger
 * tags:
 *   - name: Toll Processing
 *     description: Core toll transaction processing
 */

/**
 * @swagger
 * /api/toll/process:
 *   post:
 *     summary: Process a vehicle crossing a toll booth
 *     tags: [Toll Processing]
 *     description: >
 *       This is the core endpoint for the system.  
 *       An IoT device at a toll booth sends a vehicle's **tagId** and the booth's **boothId** to this endpoint to process a transaction.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tagId:
 *                 type: string
 *               boothId:
 *                 type: string
 *             example:
 *               tagId: "FASTAG-PUNE-9876"
 *               boothId: "MPE-KHALAPUR-01"
 *     responses:
 *       '200':
 *         description: Success (Toll paid or hometown exemption applied).
 *       '402':
 *         description: E-Challan - Insufficient balance.
 *       '403':
 *         description: E-Challan - The vehicle's tag is inactive.
 *       '404':
 *         description: E-Challan - Vehicle with this tag is not registered.
 */
router.post("/process", processToll);

module.exports = router;
