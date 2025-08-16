const express = require("express");
const router = express.Router();
const { createTollBooth } = require("../controllers/tollBoothController");

router.post("/create", createTollBooth);

module.exports = router;