const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const forecastRoutes = require("./routes/forecastRoute")
const authRoutes = require("./routes/authRoute")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/salesDB")
  .then(() => console.log("MongoDB Connected"))

app.use("/api", authRoutes)
app.use("/api", forecastRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})