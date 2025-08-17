const express = require("express");
const router = express.Router();
const {
  createTollBooth,
  getTollBooths,
  getTollBoothById,
} = require("../controllers/tollBoothController");

/**
 * @swagger
 * tags:
 *   name: Toll Booths
 *   description: API for managing toll booths
 */

/**
 * @swagger
 * /api/booths:
 *   get:
 *     summary: Returns the list of all toll booths
 *     tags: [Toll Booths]
 *     responses:
 *       200:
 *         description: The list of the toll booths
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TollBooth'
 */
router.get("/", getTollBooths);

/**
 * @swagger
 * /api/booths/{id}:
 *   get:
 *     summary: Get a toll booth by its MongoDB ID
 *     tags: [Toll Booths]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The toll booth's MongoDB ObjectId
 *     responses:
 *       200:
 *         description: The toll booth details by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TollBooth'
 *       404:
 *         description: The toll booth was not found
 */
router.get("/:id", getTollBoothById);

/**
 * @swagger
 * /api/booths/create:
 *   post:
 *     summary: Create a new toll booth
 *     tags: [Toll Booths]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               boothId:
 *                 type: string
 *               name:
 *                 type: string
 *               location:
 *                 type: object
 *                 properties:
 *                   coordinates:
 *                     type: array
 *                     items:
 *                       type: number
 *               tollAmount:
 *                 type: number
 *             example:
 *               boothId: "MPE-KHALAPUR-01"
 *               name: "Mumbai-Pune Expressway, Khalapur"
 *               location:
 *                 coordinates: [73.349, 18.784]
 *               tollAmount: 270
 *     responses:
 *       201:
 *         description: The toll booth was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TollBooth'
 *       400:
 *         description: Bad request (e.g., missing fields, ID already exists)
 */
router.post("/create", createTollBooth);

module.exports = router;
