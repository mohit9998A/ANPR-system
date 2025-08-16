// const express = require("express")
// const router = express.Router();
// const {processToll} = require("../controllers/tollController");

// router.post("/entry", processToll);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { processToll } = require("../controllers/tollController");

// The IoT device at the toll sends data to this endpoint
router.post("/process", processToll);

module.exports = router;