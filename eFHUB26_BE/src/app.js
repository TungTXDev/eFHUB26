const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const helmet = require("helmet");
const dotenv = require("dotenv");
const cors = require("cors");

const {
  handleBadRequest,
  handleNotFound,
  handleServerErrors,
} = require("./api/middlewares/errorHandlers.middleware");

const { CardRouter, PlayerRouter } = require("./api/routes/index.js");

const app = express();
dotenv.config({ quiet: true });

app.use(morgan("dev"));

// middleware setup...
// ...

app.use("/api/card", CardRouter);
app.use("/api/player", PlayerRouter);

app.use(handleBadRequest);
app.use(handleNotFound);
app.use(handleServerErrors);

module.exports = app;
