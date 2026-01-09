const express = require("express");
const cors = require("cors");
const birdsRoutes = require("./routes/birdsRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/birds", birdsRoutes);

app.use(errorHandler);

module.exports = app;
