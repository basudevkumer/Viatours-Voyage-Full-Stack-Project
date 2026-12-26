const mongoose = require("mongoose");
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

const getPublishedTours = async (req, res) => {
  try {
    const tours = await Tour.find({
      isPublish: true,
    })
      .populate("createdByAdmin", "name email")
      .sort({ createAt: -1 });

    return res.status(200).json({
      success: true,
      count: tours.length,
      tours,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get tours",
      error: error.message,
    });
  }
};

const getTourId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid tour ID",
      });
    }

    const tour = await Tour.findOne({
      _id: id,
      isPublish: true,
    }).populate("createdByAdmin", "name email");

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    return res.status(200).json({
      success: true,
      tour,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not get tour details",
      error: error.message,
    });
  }
};

const updateTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid tour Id",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "destination",
      "category",
      "images",
      "price",
      "duration",
      "maxGroupSize",
      "availableSeats",
      "included",
      "excluded",
      "isPublished",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const updatedTour = await Tour.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate("createByAdmin", "name email");

    if (!updatedTour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Tour updated successfully",
      tour: updatedTour,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Tour update failed",
      error: error.message,
    });
  }
};

module.exports = {
  createTour,
  getPublishedTours,
  getTourId,
  updateTour
};
