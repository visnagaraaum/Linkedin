const Conversation = require("../models/conversation");
const Message = require("../models/message");
const { create } = require("../models/user");


exports.addConversation = async (req,res) => {
    try{
        const senderId = req.user._id;
        const {reciverId , message } = req.body;

        let isConersation = await Conversation.findOne({
            members : { $all :[senderId,reciverId]}
        });
        if(!isConersation){
            const newConversation =  new Conversation({
                members :[senderId,reciverId]
            });
            await newConversation.save()

            const addMessage = new Message({conversation :newConversation._id ,sender:senderId,message});
            await addMessage.save();


        }else{
            const addMessage = new Message({conversation :isConersation._id ,sender:senderId,message});
            await addMessage.save();

        }
        return res.status(201).json({message: "message started"});

    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});
    }
}


exports.showAllConversation = async (req,res) =>{
    try{
        const currentUserId = req.user._id;
        const conversations = await Conversation.find({
            members : {$in :[currentUserId]}
        }).populate("members" ,"-password").sort({createdAt :-1});
        console.log(conversations);
        return res.status(201).json({
            message:"succesfully Fatched Convesation",
            conversations:conversations
        })

    }catch(err){
         console.error(err);
    res.status(500).json({error :"server error",message:err.message});
    }
}