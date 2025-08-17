const express = require("express");
const router = express.Router();
const {
  registerVehicle,
  getVehicles,
  getVehicleById,
  getVehicleByPlate,
  deleteVehicle,
} = require("../controllers/vehicleController");

/**
 * @swagger
 * tags:
 *   name: Vehicles
 *   description: The vehicle management API
 */

/**
 * @swagger
 * /api/vehicles:
 *   get:
 *     summary: Returns the list of all the vehicles
 *     tags: [Vehicles]
 *     responses:
 *       200:
 *         description: The list of the vehicles
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Vehicle'
 */
router.get("/", getVehicles);

/**
 * @swagger
 * /api/vehicles/register:
 *   post:
 *     summary: Register a new vehicle
 *     tags: [Vehicles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plateNumber:
 *                 type: string
 *               ownerName:
 *                 type: string
 *               vehicleType:
 *                 type: string
 *               homeTownCoordinates:
 *                 type: array
 *                 items:
 *                   type: number
 *     responses:
 *       201:
 *         description: The vehicle was successfully registered
 *       400:
 *         description: Bad request
 */
router.post("/register", registerVehicle);

/**
 * @swagger
 * /api/vehicles/plate/{plateNumber}:
 *   get:
 *     summary: Get a vehicle by its plate number
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: plateNumber
 *         schema:
 *           type: string
 *         required: true
 *         description: The vehicle's plate number
 *     responses:
 *       200:
 *         description: The vehicle details
 *       404:
 *         description: The vehicle was not found
 */
router.get("/plate/:plateNumber", getVehicleByPlate);

/**
 * @swagger
 * /api/vehicles/{id}:
 *   get:
 *     summary: Get a vehicle by its MongoDB ID
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The vehicle's MongoDB ObjectId
 *     responses:
 *       200:
 *         description: The vehicle details
 *       404:
 *         description: The vehicle was not found
 */
router.get("/:id", getVehicleById);

/**
 * @swagger
 * /api/vehicles/{id}:
 *   delete:
 *     summary: Deletes a vehicle by ID
 *     tags: [Vehicles]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The vehicle's MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Vehicle and associated IoT tag deleted successfully
 *       404:
 *         description: The vehicle was not found
 */
router.delete("/:id", deleteVehicle);

module.exports = router;
