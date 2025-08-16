const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db")
const tollRoutes = require("./routes/tollRoutes")
const vehicleRoutes = require("./routes/vehicleRoutes")
const tollBoothRoutes = require("./routes/tollBoothRoutes")
const iotRoutes = require("./routes/iotRoutes")

dotenv.config();
connectDB();

const app = express()
app.use(express.json())

app.use("/api/toll", tollRoutes);
app.use("/api/vehicles", vehicleRoutes)
app.use("/api/booths", tollBoothRoutes)
app.use("/api/iot" ,iotRoutes)

app.get("/",(req,res)=>res.send("Toll API Running"));

module.exports = app;