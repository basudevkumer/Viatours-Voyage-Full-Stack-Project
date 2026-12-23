const express = require("express");
const { createTour } = require("../controllers/tourController");
const adminOnly = require("../middlewares/adminMiddleware");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, adminOnly, createTour);

module.exports = router;
