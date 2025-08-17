const Vehicle = require("../models/Vehicle");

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

    // Add hometown if coordinates are provided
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

const getVehicleByPlate = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({
      plateNumber: req.params.plateNumber.toUpperCase(),
    });
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.status(200).json(vehicle);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc get all registered vehicles
// @route get /api/vehicle

const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate("iotDevice");
    res.status(200).json(vehicles);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

// @desc get a single vehicle by its database id
// @route get /api/vehicle/:id

const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate("iotDevice");
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

// delete
// @desc delete a vehicle by its id
// @route

const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        error: "Vehicle not found",
      });
    }

    // if the vehicle has a linked IoT device, delete it too prevent orphaned data

    if (vehicle.iotDevice) {
      await VehicleIot.findByIdAndDelete(vehicle.iotDevice);
    }

    // now delete the vehicle itself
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
