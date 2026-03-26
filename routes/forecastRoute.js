const express = require("express");
const router = express.Router();
const { getForecast } = require("../controllers/forecastcontroller");
const { protect } = require("../middleware/authMiddleware"); // ← add this

router.get("/forecast", protect, getForecast); // ← add protect

module.exports = router;