const express = require("express");
const router = express.Router();
const UserController = require('../controller/user');
const Authentication = require("../authentication/auth")


router.post("/registre" , UserController.registre );
router.post("/login",UserController.login);
router.post("/google",UserController.loginThrowGmail);

router.get("/self",Authentication.auth,(req,res) => {
   
    return res.status(200).json({
        user:req.user
        
    });
})


router.put("/update",Authentication.auth,UserController.upadateUser);
router.get("/user/:id" ,UserController.userShow);
router.get("/logout",Authentication.auth,UserController.logout);
router.get("/finduser" ,Authentication.auth,UserController.findUser);
router.post("/sendinFrdReq" ,Authentication.auth,UserController.sendPandingRequest);
router.post("/aceptrequest" ,Authentication.auth,UserController.aceptFriendRequest);
router.delete("/removeFreindtoList/:freindId" ,Authentication.auth,UserController.removeFreindInList)
router.get("/freindList" ,Authentication.auth,UserController.getFreindList);
router.get("/passingFreindList" ,Authentication.auth,UserController.paddingFreiendList)

module.exports =router;