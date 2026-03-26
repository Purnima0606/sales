const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
  year:    { type: Number },
  month:   { type: String },
  sales:   { type: Number },
  product: { type: String }
});

module.exports = mongoose.model("Sales", salesSchema);