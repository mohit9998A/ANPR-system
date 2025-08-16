const Vehicle = require("../models/Vehicle");
const VehicleIot = require("../models/VehicleIot");

const assignDevice = async (req, res) => {
  const { plateNumber, tagId } = req.body;

  if (!plateNumber || !tagId) {
    return res
      .status(400)
      .json({ error: "Plate number and tagId are required" });
  }

  try {
    const vehicle = await Vehicle.findOne({ plateNumber });
    if (!vehicle) {
      return res.status(404).json({
        error: "Vehicle not found. Please register the vehicle first.",
      });
    }

    // create the new IoT device document
    const newIotDevice = await VehicleIot.create({
      tagId,
      active: true,
      ownerVehicle: vehicle._id,
      homeTown: vehicle.homeTown,
    });
    // link the new device to the vehicle

    vehicle.iotDevice = newIotDevice._id;
    await vehicle.save();
    // Check if tagId is already assigned to another vehicle
    const deviceExists = await Vehicle.findOne({
      "iotDevice.tagId": tagId,
    });
    if (deviceExists) {
      return res.status(400).json({
        error: "This IoT device is already assigned to another vehicle.",
      });
    }

    vehicle.iotDevice.tagId = tagId;
    vehicle.iotDevice.active = true; // Activate the device upon assignment

    await vehicle.save();
    res.status(200).json({
      message: "IoT device assigned and activated successfully.",
      vehicle,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

const rechargeBalance = async (req, res) => {
  const { tagId, amount } = req.body;

  if (!tagId || !amount) {
    return res.status(400).json({ error: "tagId and amount are required" });
  }
  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "Invalid recharge amount" });
  }

  try {
    const iotDevice  = await VehicleIot.findOne({ tagId });
    if (!iotDevice) {
      return res
        .status(404)
        .json({ error: "No vehicle found with this device ID" });
    }

    iotDevice.balance += amount;
    await iotDevice.save();

    res.status(200).json({
      message: "Recharge successful",
      tagId: iotDevice.tagId,
      newBalance: iotDevice.balance,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// activate/deactivate iot device

const updateDeviceStatus = async (req, res) => {
  const { tagId, active } = req.body;

  if (!tagId || typeof active !== "boolean") {
    return res
      .status(400)
      .json({ error: "tagId and active status (true/false) are required" });
  }

  try {
    const iotDevice = await VehicleIot.findOne({ tagId });
    if (!iotDevice) {
      return res
        .status(404)
        .json({ error: "No vehicle found with this tag ID" });
    }

    iotDevice.active = active;
    await iotDevice.save();

    res.status(200).json({
      message: `Tag status updated to ${active ? "active" : "inactive"}.`,
      tagId: iotDevice.tagId,
      active: iotDevice.active,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

const getIotDeviceDetails = async (req, res) => {
    try {
        const { tagId } = req.params;

        // Find the IoT device and use .populate() to include the full ownerVehicle document
        const iotDevice = await VehicleIot.findOne({ tagId }).populate('ownerVehicle');

        if (!iotDevice) {
            return res.status(404).json({ error: "No IoT tag found with this tag ID" });
        }

        res.status(200).json(iotDevice);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
};

module.exports = {
  assignDevice,
  rechargeBalance,
  updateDeviceStatus,
  getIotDeviceDetails
};
