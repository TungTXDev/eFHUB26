const express = require("express");
const { CardControllerRouter } = require("../controllers"); 
// const { authenticateUser, authorizeRole } = require("../middlewares/auth.middleware.js");

const cardRouter = express.Router();

cardRouter.get("/:cardId/details", CardControllerRouter.getById);

module.exports = cardRouter;
