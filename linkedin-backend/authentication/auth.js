const Jwt = require("jsonwebtoken");

const User =require("../models/user");

exports.auth = async (req,res,next) =>{
    try{
       const token = req.cookies.token;
       if(!token){
        return res.status(401).json({error :"no token ,autherized deinied"});
       }
       const decoder = Jwt.verify(token,process.env.JWT_SECREATE);
       let  id=decoder.userId;
       req.user = await User.findOne({_id:id}).select("-password");
       next();

    }
    catch(err){


        console.log(err);
        res.status(401).json({error:"Token is Invalid"});

    }
}