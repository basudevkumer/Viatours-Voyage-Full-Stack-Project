const express = require("express");
const {
  createTour,
  getPublishedTours,
} = require("../controllers/tourController");
const adminOnly = require("../middlewares/adminMiddleware");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getPublishedTours);
router.post("/", protect, adminOnly, createTour);

module.exports = router;
