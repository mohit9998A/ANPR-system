const Vehicle = require("../models/Vehicle");

const registerVehicle = async (req, res) => {
  const { plateNumber, ownerName, vehicleType, homeTownCoordinates } = req.body;

  if (!plateNumber || !ownerName || !vehicleType) {
    return res
      .status(400)
      .json({ error: "Plate number, owner name, and vehicle type are required." });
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
        type: 'Point',
        coordinates: homeTownCoordinates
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

module.exports = {
  registerVehicle,
  getVehicleByPlate,
};
