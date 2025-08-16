// const express = require("express");
// const router = express.Router();
// const {getVehicleByTag} = require("../controllers/vehicleController");

// router.get("/:tagId", getVehicleByTag);

// module.exports= router;

const express = require("express");
const router = express.Router();
const { registerVehicle, getVehicleByPlate } = require("../controllers/vehicleController");

router.post("/register", registerVehicle);
router.get("/:plateNumber", getVehicleByPlate);

module.exports = router;