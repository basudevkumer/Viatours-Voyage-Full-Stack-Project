const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./routes/authRoutes");
const tourRoute = require("./routes/tourRoutes");

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tours", tourRoute);

app.get("/api/health", (req, res) => {
  return res.json({ message: "Backend is running" });
});

module.exports = app;
