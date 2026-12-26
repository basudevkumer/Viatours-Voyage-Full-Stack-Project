const express = require("express");
const {
  createTour,
  getPublishedTours,
  getTourId,
} = require("../controllers/tourController");
const adminOnly = require("../middlewares/adminMiddleware");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getPublishedTours);
router.post("/", protect, adminOnly, createTour);
router.get("/:id", getTourId);

module.exports = router;
