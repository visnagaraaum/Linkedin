const Comment = require("../models/comment");
const Post = require("../models/post");
const Notification = require("../models/notification");
const { post } = require("../routes/comment");
const { create } = require("../models/user");


exports.postComment = async (req,res) => {
    try{

        const {postId, comment } = req.body;
       
        const userId = req.user._id;

        const exitsPost = await Post.findById(postId).populate("user");
        if(!exitsPost){
            return res.status(400).json({error:"This post not found"});

        }

        exitsPost.comments++;
        

        await exitsPost.save();

        const newcomment =  new Comment({user :userId,post :postId,comment});
        
        await newcomment.save();

        const populateComment = await Comment.findById(newcomment._id).populate("user" , "f_name headline  profile_pic")

        const contant=`${req.user.f_name} has commented post`;

       console.log(exitsPost.user._id);
        const notification =  new Notification({sender :userId,reciever :exitsPost.user._id,contant,type:'comment',postId:postId.toString()})
        
        await notification.save();

        return res.status(201).json({
            message :"commented sucessfully",
            populateComment:populateComment
            

        });

    } 
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}


exports.getAllPost = async (req,res) => {
    try{
      const  {postId} = req.params;

      const isPostExits = await Post.findById(postId);
      if(!isPostExits){
        return res.status(400).json({error:"this post not found"});
      }

      const cooments = await Comment.find({post :postId}).sort({createdAt :-1}).populate("user" ,"f_name headline  profile_pic");
      return res.status(201).json({message : "this comment feach",
        comments :cooments
      });
    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}