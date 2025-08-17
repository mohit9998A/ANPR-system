// const express = require("express")
// const router = express.response()
// const {registerIot} = require("../controllers/iotController")

// router.post("/register", registerIot);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { assignDevice, rechargeBalance,updateDeviceStatus,getIotDeviceDetails,getIotDevices,deleteIotDevice  } = require("../controllers/iotController");


router.post("/assign", assignDevice);
router.patch("/recharge", rechargeBalance);
router.patch("/status", updateDeviceStatus);
router.get("/:tagId", getIotDeviceDetails)
router.get("/", getIotDevices)
router.get("/:tagId", deleteIotDevice)

module.exports = router;