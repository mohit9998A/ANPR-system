const Vehicle = require("../models/Vehicle");
const VehicleIot = require("../models/VehicleIot"); // <-- FIX: Import the VehicleIot model

// @desc    Register a new vehicle
// @route   POST /api/vehicles/register
const registerVehicle = async (req, res) => {
  const { plateNumber, ownerName, vehicleType, homeTownCoordinates } = req.body;

  if (!plateNumber || !ownerName || !vehicleType) {
    return res.status(400).json({
      error: "Plate number, owner name, and vehicle type are required.",
    });
  }

  try {
    let vehicle = await Vehicle.findOne({ plateNumber });
    if (vehicle) {
      return res
        .status(400)
        .json({ error: "Vehicle with this plate number already exists." });
    }

    const vehicleData = { plateNumber, ownerName, vehicleType };

    if (homeTownCoordinates && homeTownCoordinates.length === 2) {
      vehicleData.homeTown = {
        type: "Point",
        coordinates: homeTownCoordinates,
      };
    }

    vehicle = await Vehicle.create(vehicleData);
    res
      .status(201)
      .json({ message: "Vehicle registered successfully", vehicle });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Get a single vehicle by its plate number
// @route   GET /api/vehicles/plate/:plateNumber
const getVehicleByPlate = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({
      plateNumber: req.params.plateNumber.toUpperCase(),
    }).populate("iotDevice"); // <-- IMPROVEMENT: Added populate for consistency
    
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.status(200).json(vehicle);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Get all registered vehicles
// @route   GET /api/vehicles
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate("iotDevice");
    res.status(200).json(vehicles);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Get a single vehicle by its database ID
// @route   GET /api/vehicles/:id
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate("iotDevice");
    if (!vehicle) {
      return res.status(44).json({ error: "Vehicle not found" });
    }
    res.status(200).json(vehicle); // <-- FIX: Added the success response
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Delete a vehicle by its ID
// @route   DELETE /api/vehicles/:id
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        error: "Vehicle not found",
      });
    }

    // If the vehicle has a linked IoT device, delete it too to prevent orphaned data
    if (vehicle.iotDevice) {
      await VehicleIot.findByIdAndDelete(vehicle.iotDevice);
    }

    // Now delete the vehicle itself
    await Vehicle.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Vehicle and associated IoT tag deleted successfully.",
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  registerVehicle,
  getVehicleByPlate,
  getVehicles,
  getVehicleById,
  deleteVehicle,
};