const Conversation = require("../models/conversation");
const Message = require("../models/message");


exports.sendMessage = async (req,res) =>{
    try{
        
        const { conversation,message,picture} = req.body;
        let addMessage = new Message({sender:req.user._id,conversation,message,picture});

        await addMessage.save();
        let populateMessage = await addMessage.populate("sender");
        // console.log(populateMessage);
        return res.status(201).json({populateMessage});
    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});
    }
}

exports.getAllMessage = async (req,res) =>{
    try{
        let {conId} = req.params;
        let message = await Message.find({
            conversation :conId
        }).populate("sender");
        // console.log(message);
        return res.status(200).json({
            messages:"susesfully fatched message",
            messages: message
        })

    }
    catch(err){
        
  console.error(err);
    res.status(500).json({error :"server error",message:err.message});
    }
}
            
            
    
