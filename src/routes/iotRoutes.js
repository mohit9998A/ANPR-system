const express = require("express");
const router = express.Router();
const {
  assignDevice,
  rechargeBalance,
  getRechargeHistory,
  updateDeviceStatus,
  getIotDeviceDetails,
  getIotDevices,
  deleteIotDevice,
} = require("../controllers/iotController");

/**
 * @swagger
 * openapi: 3.0.0
 * info:
 *   title: Vehicle IoT API
 *   version: 1.0.0
 *   description: API for managing vehicle IoT tags
 *
 * tags:
 *   - name: IoT Devices
 *     description: API for managing vehicle IoT tags
 *
 * paths:
 *   /api/iot:
 *     get:
 *       summary: Returns the list of all assigned IoT devices
 *       tags: [IoT Devices]
 *       responses:
 *         '200':
 *           description: The list of IoT devices
 *           content:
 *             application/json:
 *               schema:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/VehicleIot'
 *
 *   /api/iot/{tagId}:
 *     get:
 *       summary: Get a single IoT device by its tagId
 *       tags: [IoT Devices]
 *       parameters:
 *         - in: path
 *           name: tagId
 *           schema:
 *             type: string
 *           required: true
 *           description: The unique ID of the IoT tag
 *       responses:
 *         '200':
 *           description: The IoT device details
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/VehicleIot'
 *         '404':
 *           description: The IoT device was not found
 *
 *     delete:
 *       summary: Deletes an IoT tag by its tagId
 *       tags: [IoT Devices]
 *       parameters:
 *         - in: path
 *           name: tagId
 *           schema:
 *             type: string
 *           required: true
 *           description: The unique ID of the IoT tag to delete
 *       responses:
 *         '200':
 *           description: IoT tag un-assigned and deleted successfully
 *         '404':
 *           description: The tag was not found
 *
 *   /api/iot/assign:
 *     post:
 *       summary: Assign an IoT tag to a vehicle
 *       tags: [IoT Devices]
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 plateNumber:
 *                   type: string
 *                 tagId:
 *                   type: string
 *               example:
 *                 plateNumber: "KA01MJ5555"
 *                 tagId: "FASTAG-ABC-123"
 *       responses:
 *         '200':
 *           description: The tag was successfully assigned
 *         '400':
 *           description: Bad request (e.g., missing fields, tag already exists)
 *
 *   /api/iot/recharge:
 *     patch:
 *       summary: Recharge the balance of an IoT tag
 *       tags: [IoT Devices]
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 tagId:
 *                   type: string
 *                 amount:
 *                   type: number
 *               example:
 *                 tagId: "FASTAG-ABC-123"
 *                 amount: 500
 *       responses:
 *         '200':
 *           description: Recharge successful
 *         '400':
 *           description: Bad request (e.g., invalid amount)
 *         '404':
 *           description: The tag was not found
 *
 *   /api/iot/{tagId}/rechargeHistory:
 *     get:
 *       summary: Get the recharge history of an IoT tag
 *       tags: [IoT Devices]
 *       parameters:
 *         - in: path
 *           name: tagId
 *           schema:
 *             type: string
 *           required: true
 *           description: The unique ID of the IoT tag
 *       responses:
 *         '200':
 *           description: List of recharge history entries
 *           content:
 *             application/json:
 *               schema:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     amount:
 *                       type: number
 *                       example: 500
 *                     date:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-09-20T12:30:00Z"
 *         '404':
 *           description: The tag was not found
 *
 *   /api/iot/status:
 *     patch:
 *       summary: Activate or deactivate an IoT tag
 *       tags: [IoT Devices]
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 tagId:
 *                   type: string
 *                 active:
 *                   type: boolean
 *               example:
 *                 tagId: "FASTAG-ABC-123"
 *                 active: false
 *       responses:
 *         '200':
 *           description: Status updated successfully
 *         '404':
 *           description: The tag was not found
 *
 * components:
 *   schemas:
 *     VehicleIot:
 *       type: object
 *       properties:
 *         tagId:
 *           type: string
 *           example: FASTAG-ABC-123
 *         plateNumber:
 *           type: string
 *           example: KA01MJ5555
 *         balance:
 *           type: number
 *           example: 1200
 *         active:
 *           type: boolean
 *           example: true
 */

router.get("/", getIotDevices);
router.get("/:tagId", getIotDeviceDetails);
router.post("/assign", assignDevice);
router.patch("/recharge", rechargeBalance);
router.get("/:tagId/rechargeHistory", getRechargeHistory);
router.patch("/status", updateDeviceStatus);
router.delete("/:tagId", deleteIotDevice);

module.exports = router;
