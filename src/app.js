const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const tollRoutes = require("./routes/tollRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const tollBoothRoutes = require("./routes/tollBoothRoutes");
const iotRoutes = require("./routes/iotRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const disputeRoutes = require("./routes/disputeRoutes");

const swaggerJsDocs = require("swagger-jsdoc");
const redoc = require("redoc-express");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(
  cors({
    origin: [
      /\.onrender\.com$/,
      "http://localhost:5173",
      "http://localhost:5174",
    ],
  })
);
app.use(express.json());

app.get("/health", (req, res) => res.status(200).send("ok"));

// swagger configuration
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Toll Management System API",
      version: "1.0.0",
      description: "API documentation for the Toll Management System",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 8000}`,
        description: "Development Server",
      },
      {
        url: "https://toll-tax-server.onrender.com",
        description: "Production Server",
      },
    ],
    // --- ADD ALL YOUR SCHEMAS HERE ---
    components: {
      schemas: {
        Vehicle: {
          type: "object",
          properties: {
            _id: { type: "string", description: "Auto-generated ID" },
            plateNumber: { type: "string" },
            ownerName: { type: "string" },
            vehicleType: { type: "string" },
            homeTown: { type: "object", description: "GeoJSON Point" },
            iotDevice: {
              type: "string",
              description: "ObjectId of the linked VehicleIot",
            },
            tollHistory: {
              type: "array",
              description: "List of toll crossings",
            },
          },
        },
        TollBooth: {
          type: "object",
          properties: {
            _id: { type: "string" },
            boothId: { type: "string" },
            name: { type: "string" },
            location: { type: "object", description: "GeoJSON Point" },
            tollAmount: { type: "number" },
          },
        },
        VehicleIot: {
          type: "object",
          properties: {
            _id: { type: "string" },
            tagId: { type: "string" },
            balance: { type: "number" },
            active: { type: "boolean" },
            ownerVehicle: {
              type: "string",
              description: "ObjectId of the linked Vehicle",
            },
          },
        },
        Transaction: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Auto-generated transaction ID",
            },
            vehicleId: {
              $ref: "#/components/schemas/Vehicle",
              description: "The vehicle involved in the transaction",
            },
            boothId: {
              $ref: "#/components/schemas/TollBooth",
              description: "The toll booth where the transaction occurred",
            },
            amount: { type: "number", description: "Toll amount charged" },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Transaction timestamp",
            },
          },
        },
      },
    },
  },

  apis: ["src/routes/*.js"],
};

const swaggerSpec = swaggerJsDocs(swaggerOptions);

app.get("/api-docs.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});
app.get(
  "/api-docs",
  redoc({
    title: "Toll Tax Management API Docs",
    specUrl: "/api-docs.json",
  })
);

// api routes
app.use("/api/toll", tollRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/booths", tollBoothRoutes);
app.use("/api/iot", iotRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api", disputeRoutes);

app.get("/", (req, res) =>
  res.send(
    "<h1>Toll Management System API</h1><p>Navigate to <a href='/api-docs'>/api-docs</a> for documentation.</p>"
  )
);

module.exports = app;
