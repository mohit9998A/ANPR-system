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

module.exports = {
  createTollBooth,
};
