
const Post = require("../models/post");


exports.addPost = async (req ,res) => {

    try{
        const {desc,imageLink} = req.body;
        
        let userId = req.user._id;

        const addPost = new Post({user:userId,desc,imageLink});
        if(!addPost){
            return res.status(400).json({error : "somthing weant wrong"});
        }

        await addPost.save();
        return res.status(200).json({
            message: "this post susesfuly posted",
            post:addPost
        });


    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}
exports.likeDislikePost = async (req,res) => {
    try{
        const selfId=req.user._id;
        const {postId} = req.body;
        console.log(postId);

        const post= await Post.findById(postId);

        if(!post){
            return res.status(400).json({error : "no such post find"});
        }
        const index = post.likes.findIndex( id => id.equals(selfId));


        if(index !== -1){
            post.likes.splice(index,1); //user alwered liked please remove that
        }else{
            post.likes.push(selfId) // user is not exits please like
        }

        await post.save();

        return res.status(200).json({
            message : index !== -1 ? 'disLiked post' :'Liked post',
            likes :post.likes
        });


    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }

}

exports.giveAllPost = async (req,res) => {
    try{
        
        const posts= await Post.find({}).sort({createdAt : -1}).populate("user","-password");

        return res.status(200).json({message :"all post",
            posts :posts
        });

    }
     catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.getPostById = async (req,res) => {
    try{

        const {postId} = req.params;
        const post= await Post.findById(postId).populate("user","-password");

        if(!post) {
            return res.status(400).json({error : "this post not does exits"});
        }
        return res.status(200).json({
            message : "this data",
            post :post
        })



    }
      catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }

}

exports.topFivePost = async (req,res) => {
    try{

        const {userId} = req.params;
        console.log(userId);
        const posts= await Post.find({user:userId}).sort({createdAt : -1}).populate("user","-password").limit(5);
         return res.status(200).json({
            message : "feach data",
            posts :posts
        })

    }
     catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.showAllPost =async (req,res) => {
    try{

         const {userId} = req.params;
         const posts= await Post.find({user:userId}).sort({createdAt : -1}).populate("user","-password");
         return res.status(200).json({
            message : "feach data",
            posts :posts
        })
    }
     catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}