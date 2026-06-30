const express = require("express");
const router = express.Router();
const NotificationController = require('../controller/notification');
const Authentication = require("../authentication/auth")


router.get("/" ,Authentication.auth,NotificationController.getAllNotificatio)
router.put("/isread" ,Authentication.auth,NotificationController.upadateRead)
router.get("/activeNotification" ,Authentication.auth ,NotificationController.activeNotify)



module.exports =router;