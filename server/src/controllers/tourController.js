const Tour = require("../models/Tour");

const createTour = async (req, res) => {
  try {
    const {
      title,
      description,
      destination,
      category,
      images,
      price,
      duration,
      maxGroupSize,
      availableSeats,
      included,
      excluded,
    } = req.body;

    const tour = await Tour.create({
      title,
      description,
      destination,
      category,
      images,
      price,
      duration,
      maxGroupSize,
      availableSeats,
      included,
      excluded,
      createdByAdmin: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Tour created successfully",
      tour,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Tour creation failed",
      error: error.message,
    });
  }
};

module.exports = {
  createTour,
};

