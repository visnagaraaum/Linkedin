const express = require("express");
const router = express.Router();
const PostController = require('../controller/post');
const Authentication = require("../authentication/auth")


router.post("/" ,Authentication.auth,PostController.addPost);
router.post("/likeDislike" ,Authentication.auth,PostController.likeDislikePost);
router.get("/giveAllPost",PostController.giveAllPost);

router.get("/getPostById/:postId" ,PostController.getPostById)
router.get("/TopFivePost/:userId" ,PostController.topFivePost)
router.get("/showAllPost/:userId" ,PostController.showAllPost)

module.exports =router;