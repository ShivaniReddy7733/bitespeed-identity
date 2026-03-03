const express = require("express");
require("dotenv").config();
require("./db");
const identifyRoutes = require("./routes/identify.routes");

const app = express();

// Middleware
app.use(express.json());

// Health check route (VERY IMPORTANT for Render)
app.get("/", (req, res) => {
  res.status(200).send("Bitespeed Identity Reconciliation API is running 🚀");
});

// Main route
app.use("/identify", identifyRoutes);

// Use Render's PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});