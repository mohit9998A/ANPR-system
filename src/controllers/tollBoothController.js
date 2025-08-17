const TollBooth = require("../models/TollBooth");

const createTollBooth = async (req, res) => {
  const { boothId, name, location, tollAmount } = req.body;

  if (!boothId || !name || !location || !location.coordinates) {
    return res.status(400).json({
      error: "boothId, name, and location coordinates are required.",
    });
  }

  try {
    let booth = await TollBooth.findOne({ boothId });
    if (booth) {
      return res
        .status(400)
        .json({ error: "A toll booth with this ID already exists." });
    }

    booth = await TollBooth.create({
      boothId,
      name,
      location: {
        type: "Point",
        coordinates: location.coordinates, // [longitude, latitude]
      },
      tollAmount,
    });

    res
      .status(201)
      .json({ message: "Toll booth created successfully", booth });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

/**
 * @desc    Get all toll booths
 * @route   GET /api/booths
 */
const getTollBooths = async (req, res) => {
    try {
        const booths = await TollBooth.find();
        res.status(200).json(booths);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
};

/**
 * @desc    Get a single toll booth by its database ID
 * @route   GET /api/booths/:id
 */
const getTollBoothById = async (req, res) => {
    try {
        const booth = await TollBooth.findById(req.params.id);
        if (!booth) {
            return res.status(404).json({ error: "Toll booth not found" });
        }
        res.status(200).json(booth);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
};

module.exports = {
  createTollBooth,
  getTollBooths,
  getTollBoothById
};
