const express = require("express");
require("dotenv").config();
require("./db");
const identifyRoutes = require("./routes/identify.routes");

const app = express();

app.use(express.json());

app.use("/identify", identifyRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});