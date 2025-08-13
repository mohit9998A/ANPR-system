const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
// const path = require("path");
// dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Toll system server");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Severing is running on port: ${PORT}`));
