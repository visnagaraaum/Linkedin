const express = require("express");
const router = express.Router();
const CommentController = require('../controller/comment');
const Authentication = require("../authentication/auth")

router.post("/" ,Authentication.auth,CommentController.postComment)
router.get("/:postId" ,Authentication.auth,CommentController.getAllPost);


module.exports =router;