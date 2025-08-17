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
    const iotDevice = await VehicleIot.findOne({ tagId });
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

// @desc all IoT devices
// @route get /api/iot

const getIotDevices = async (req, res) => {
  try {
    const iotDevices = await Vehicle.find().populate("ownerVehicle");
    res.status(200).json(iotDevices);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

// @desc delete and IoT device by tagId
// @route  delete /api/iot/:tagId

const deleteIotDevice =async(req,res)=>{
  try {
    const {tagId}  = req.params;

    const iotDevice = await Vehicle.findOne({tagId})
    if(!iotDevice){
      return res.status(400).json({error:"Not IoT tag found with this tag ID"})
    }

// unlink the device from the registered vehicle
    await Vehicle.findByIdAndUpdate(iotDevice.ownerVehicle,{
      $set:{iotDevice:null}
    })

    // now delete the iot device
    await VehicleIot.findByIdAndDelete(iotDevice._id)
    res.status(200).json({message:"IoT tag unassigned and deleted Successfully"})
  } catch (error) {
    console.error(error.message)
    res.status(500).send("Server Error")
  }
}
module.exports = {
  assignDevice,
  rechargeBalance,
  updateDeviceStatus,
  getIotDeviceDetails,
  getIotDevices,
  deleteIotDevice
};
