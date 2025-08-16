const Vehicle = require("../models/Vehicle");
const TollBooth = require("../models/TollBooth");
const Transaction = require("../models/Transaction");
const VehicleIot = require("../models/VehicleIot"); 
// Haversine formula to calculate distance in KM
function getDistanceKm(coord1, coord2) {
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;
  const R = 6371; // Radius of Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

exports.processToll = async (req, res) => {
  const { tagId, boothId } = req.body;

  if (!tagId || !boothId) {
    return res.status(400).json({ error: "tagId and boothId are required." });
  }

  try {
    const booth = await TollBooth.findOne({ boothId });
    if (!booth) {
      return res.status(404).json({ error: "Toll booth not found." });
    }

    // --- 2. Query VehicleIot first and populate the ownerVehicle ---
    const iotDevice = await VehicleIot.findOne({ tagId }).populate(
      "ownerVehicle"
    );

    // Scenario 1: Tag not found or not linked to a vehicle
    if (!iotDevice || !iotDevice.ownerVehicle) {
      const txn = await Transaction.create({
        boothId: booth._id,
        tagId,
        amount: booth.tollAmount,
        status: "vehicle_not_registered",
        challanGenerated: true,
      });
      return res.status(404).json({
        status: "E_CHALLAN",
        reason: "Vehicle with this tag is not registered or linked.",
        transaction: txn,
      });
    }

    // --- 3. The vehicle is now accessed from the populated iotDevice ---
    const vehicle = iotDevice.ownerVehicle;

    // Scenario 2: Tag is Not Active
    if (!iotDevice.active) {
      // <-- 4. Access properties directly from iotDevice
      vehicle.tollHistory.push({
        boothId: booth._id,
        amount: booth.tollAmount,
        status: "tag_inactive",
      });
      await vehicle.save(); // <-- 5. Save the vehicle document
      const txn = await Transaction.create({
        vehicleId: vehicle._id,
        boothId: booth._id,
        tagId,
        amount: booth.tollAmount,
        status: "tag_inactive",
        challanGenerated: true,
      });
      return res.status(403).json({
        status: "E_CHALLAN",
        reason: "The vehicle's tag is inactive.",
        transaction: txn,
      });
    }

    // Scenario 3: Hometown Exemption
    const homeTown = vehicle.homeTown; // <-- 4. Access properties directly from iotDevice
    if (homeTown && homeTown.coordinates && homeTown.coordinates.length === 2) {
      const distance = getDistanceKm(
        homeTown.coordinates,
        booth.location.coordinates
      );
      if (distance <= 20) {
        vehicle.tollHistory.push({
          boothId: booth._id,
          amount: 0,
          status: "hometown_exempt",
        });
        await vehicle.save(); // <-- 5. Save the vehicle document
        const txn = await Transaction.create({
          vehicleId: vehicle._id,
          boothId: booth._id,
          tagId,
          amount: 0,
          status: "hometown_exempt",
        });
        return res.status(200).json({
          status: "SUCCESS",
          reason: "Hometown exemption applied.",
          transaction: txn,
        });
      }
    }

    // Scenario 4: Insufficient Balance
    if (iotDevice.balance < booth.tollAmount) {
      // <-- 4. Access properties directly from iotDevice
      vehicle.tollHistory.push({
        boothId: booth._id,
        amount: booth.tollAmount,
        status: "insufficient_balance",
      });
      await vehicle.save(); // <-- 5. Save the vehicle document
      const txn = await Transaction.create({
        vehicleId: vehicle._id,
        boothId: booth._id,
        tagId,
        amount: booth.tollAmount,
        status: "insufficient_balance",
        challanGenerated: true,
      });
      return res.status(402).json({
        status: "E_CHALLAN",
        reason: "Insufficient balance.",
        currentBalance: iotDevice.balance,
        transaction: txn,
      });
    }

    // Scenario 5: Successful Toll Deduction
    iotDevice.balance -= booth.tollAmount; // <-- 4. Access properties directly from iotDevice
    vehicle.tollHistory.push({
      boothId: booth._id,
      amount: booth.tollAmount,
      status: "paid",
    });

    // --- 6. Save changes to both documents ---
    await Promise.all([iotDevice.save(), vehicle.save()]);

    const txn = await Transaction.create({
      vehicleId: vehicle._id,
      boothId: booth._id,
      tagId,
      amount: booth.tollAmount,
      status: "paid",
    });

    res.status(200).json({
      status: "SUCCESS",
      message: "Toll paid successfully.",
      newBalance: iotDevice.balance,
      transaction: txn,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};
