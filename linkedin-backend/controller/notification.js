const Notification = require("../models/notification");
const mongoose =require("mongoose");


exports.getAllNotificatio = async (req,res) => {
    try{
        const owenId = req.user._id;
       
        const notifiactions = await Notification.find({reciever:owenId}).sort({createdAt : -1}).populate("sender reciever")
        
        return res.status(200).json({message : "notification sucessfull fatched",
            notifiactions:notifiactions
     } );
    }
    catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.upadateRead = async (req,res) => {
    try{

        const {notificationId} = req.body;

        const notifiaction =await Notification.findByIdAndUpdate(notificationId,{ isread :true})

        if(!notifiaction){
            return res.status(400).json({error :"this notification not found"});
        }

        return res.status(200)
        .json({message : "read notification"});


    }
      catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.activeNotify = async (req,res) => {
    try{
        const owenId = req.user._id;
        const notifications= await Notification.find({reciever :owenId, isread:false});
        return res.status(200).json({
            message: "notifiaction number fatched susesfully",
            count :notifications.length
        })


    }
          catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }

}