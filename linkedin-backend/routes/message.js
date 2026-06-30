const express = require("express");
const router = express.Router();
const Authentication = require("../authentication/auth");
const MessageController = require("../controller/message");

router.post("/" ,Authentication.auth,MessageController.sendMessage);
router.get("/:conId",Authentication.auth,MessageController.getAllMessage);

module.exports =router;