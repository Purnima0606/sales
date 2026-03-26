const Sales = require("../models/sales");
const forecastSales = require("../services/forecastAlgorithm");

const getForecast = async (req, res) => {
  try {
    // Get data from MongoDB
    const rawData = await Sales.find();

    // Clean MongoDB fields to plain objects
    const data = rawData.map((item) => ({
      month: item.month,
      year: item.year,
      sales: item.sales,
      product: item.product,
    }));

    console.log("Data from MongoDB:", data); // ← add this to debug

    // Await the LSTM forecast
    const result = await forecastSales(data);

    res.json(result);

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getForecast };