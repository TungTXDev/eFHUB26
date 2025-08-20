const express = require("express");
const { PlayerControllerRouter } = require("../controllers"); 
// const { authenticateUser, authorizeRole } = require("../middlewares/auth.middleware.js");

const playerRouter = express.Router();

playerRouter.get("/:playerId/details", PlayerControllerRouter.getById);

module.exports = playerRouter;
