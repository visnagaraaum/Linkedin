const mongoose = require("mongoose");

const CommentSchema = mongoose.Schema({
    user : {
        type :mongoose.Schema.Types.ObjectId,
        ref :'user',
        require :true
    },
    post :{
        type :mongoose.Schema.Types.ObjectId,
        ref : 'post',
        require :true
    },
    comment : {
        type :String,
        require :true
    }

},{timeseries :true});

const CommentModel =mongoose.model('comment', CommentSchema);

module.exports=CommentModel;