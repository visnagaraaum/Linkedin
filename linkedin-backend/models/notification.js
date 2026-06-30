const mongoose =require("mongoose");

const NotificationSchema  =mongoose.Schema({
   
    sender : {
        type :mongoose.Schema.Types.ObjectId,
        ref :'user',
        required : true
    },
    reciever : {
        type :mongoose.Schema.Types.ObjectId,
        ref :'user',
       required : true

    },

    contant : {
        type :String,
        required : true
    },
    type : {
        type :String,
        required : true,
        enum : [ 'friendRequest', 'comment']
    },
    isread:{
        type :Boolean,
        default :false
    },
    postId : {
        type :String,
        default : ""
    }
},{timestamps : true});

const NotificationModel  = mongoose.model('notification' ,NotificationSchema);
module.exports= NotificationModel;