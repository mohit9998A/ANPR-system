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
      return res
        .status(404)
        .json({
          error: "Vehicle not found. Please register the vehicle first.",
        });
    }
    if (vehicle.iotDevice) {
      return res
        .status(400)
        .json({ error: "This vehicle already has a tag assigned." });
    }
    const deviceExists = await VehicleIot.findOne({ tagId });
    if (deviceExists) {
      return res
        .status(400)
        .json({
          error: "This IoT tag is already assigned to another vehicle.",
        });
    }

    const newIotDevice = await VehicleIot.create({
      tagId,
      active: true,
      ownerVehicle: vehicle._id,
    });

    vehicle.iotDevice = newIotDevice._id;
    await vehicle.save();

    res
      .status(200)
      .json({
        message: "IoT device assigned and activated successfully.",
        iotDevice: newIotDevice,
      });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

const rechargeBalance = async (req, res) => {
  // This function is correct.
  const { tagId, amount } = req.body;
  if (!tagId || !amount) {
    return res.status(400).json({ error: "tagId and amount are required" });
  }
  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "Invalid recharge amount" });
  }
  try {
    const iotDevice = await VehicleIot.findOne({ tagId });
    if (!iotDevice) {
      return res
        .status(404)
        .json({ error: "No IoT tag found with this tag ID" });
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

const updateDeviceStatus = async (req, res) => {
  // This function is correct.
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
        .json({ error: "No IoT tag found with this tag ID" });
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
  // This function is correct.
  try {
    const { tagId } = req.params;
    const iotDevice = await VehicleIot.findOne({ tagId }).populate(
      "ownerVehicle"
    );
    if (!iotDevice) {
      return res
        .status(404)
        .json({ error: "No IoT tag found with this tag ID" });
    }
    res.status(200).json(iotDevice);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Get all IoT devices
// @route   GET /api/iot
const getIotDevices = async (req, res) => {
  try {
    // --- FIX: You must query the VehicleIot model, not the Vehicle model ---
    const iotDevices = await VehicleIot.find().populate("ownerVehicle");
    res.status(200).json(iotDevices);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc    Delete an IoT device by tagId
// @route   DELETE /api/iot/:tagId
const deleteIotDevice = async (req, res) => {
  try {
    const { tagId } = req.params;

    // --- FIX: You must query the VehicleIot model to find the device ---
    const iotDevice = await VehicleIot.findOne({ tagId });
    if (!iotDevice) {
      return res
        .status(404)
        .json({ error: "No IoT tag found with this tag ID" });
    }

    // Unlink the device from the registered vehicle
    await Vehicle.findByIdAndUpdate(iotDevice.ownerVehicle, {
      $set: { iotDevice: null },
    });

    // Now delete the iot device itself
    await VehicleIot.findByIdAndDelete(iotDevice._id);
    res
      .status(200)
      .json({ message: "IoT tag unassigned and deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  assignDevice,
  rechargeBalance,
  updateDeviceStatus,
  getIotDeviceDetails,
  getIotDevices,
  deleteIotDevice,
};
