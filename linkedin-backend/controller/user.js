// const UserModel = require("../models/user");

const User =require("../models/user");
const bcryptjs = require("bcryptjs");
const {OAuth2Client} = require('google-auth-library');
const Jwt = require("jsonwebtoken");
const NotificationModel = require("../models/notification");

const client = new OAuth2Client(process.env.GOOGLE_AUT_KEY);

const cookieOptions ={
  httpOnly :true,
  secure :false, // production time ma true karava nu
  sameSite :'Lax' // production time none
};



exports.loginThrowGmail = async (req,res) => {
  try{
    const {token} = req.body;
   const ticket = await client.verifyIdToken({
    idToken :token,
    audience:process.env.GOOGLE_AUT_KEY
   });

   const payload=ticket.getPayload();
   
   const {sub,email,name,picture} =payload;
   let UserExits =await User.findOne({email});



   if(!UserExits){
    // register  the user 

    UserExits = await User.create({
      googleId:sub,
      email,
      f_name:name,
      profile_pic:picture
    });
   }

    let jwtToken = Jwt.sign({userId:UserExits._id} ,process.env.JWT_SECREATE);
   res.cookie('token',jwtToken,cookieOptions);
   return res.status(200).json({user:UserExits});


  }
  catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.registre = async (req,res) =>{

   try {
      
    let {email,password,f_name} =req.body;
    let isExits = await User.findOne({email});
    if(isExits){
      return res.status(400).json({error :"you are alredy login, please try with another email"});
    }
    const hashPassword = await bcryptjs.hash(password,12);
    const newUser = new User({email,password:hashPassword,f_name});

    
    await newUser.save();

    return res.status(200).json({message:"user register succesfuly",success :true,data :newUser});


   }catch(err) {

    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

   }

}

exports.login = async (req,res) => {
  try{
    let {email,password} =req.body;
    let UserExits = await User.findOne({email});

    if(UserExits && !UserExits.password){
      return res.status(400).json({error :"Plese login through with email"});
    }

    
    if(UserExits && await bcryptjs.compare(password,UserExits.password)){

      let jwtToken = Jwt.sign({userId:UserExits._id} ,process.env.JWT_SECREATE);
      res.cookie('token',jwtToken,cookieOptions);
      

      
      return res.json({message:"You are successfuly login",success :true,UserExits : UserExits});

    }
    else{
        return res.status(400).json({error :"Invalid crediantels"});
    }

  }catch(err) {

    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

   }
}

exports.upadateUser =async (req,res) => {
  
try{
    const {user} =req.body;
   
    
    const isExits = await User.findById(req.user._id);
    
    if(!isExits){
      return res.status(400).json({error:"user doese't exits"});
    }
    const upadateData =await User.findByIdAndUpdate(isExits._id,user);
    
    const upadetedData = await User.findById(req.user._id);
    res.status(200)
    .json({message :"user is upadeted sucessfuly",user:upadetedData} );
  }
    catch(err){
     console.error(err);
    res.status(500).json({error :"server error",message:err.message});
  }
}
  
exports.userShow = async (req,res) => {
  try{
    const {id} = req.params;
    console.log(id);

    const user = await User.findById(id);
    if(!user){
      return res.status(400).json({error:"user doese't exits"});
    }
        res.status(200)
    .json({message :"this is user",user:user} );


  }
  catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }

}

exports.logout= async (req,res)  =>{
res.clearCookie('token',cookieOptions).json({message:"this logged sucessfuly"});
}

exports.findUser = async (req,res) =>{
    try{
      const {query} = req.query;

      const users  =await User.find({
        $and :[
          {_id : {$ne : req.user._id}},
          {
            $or: [
              {name :{$regex : new RegExp(`^${query}`,'i')}},
              {email :{$regex : new RegExp(`^${query}`,'i')}}
            ]
          }
        ]
      })

     return res.status(201).json({
      message : "Feached User",
      users:users
     });   


    }
     catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.sendPandingRequest = async (req,res) => {
  try{
    const sender = req.user._id;
    const {reciever} = req.body;
    console.log(reciever);

    const recieverExits = await User.findById(reciever);
    console.log(recieverExits);
    if(!recieverExits) {
      return res.status(400).json({error :"this user not found"});
    }
      console.log(req.user.friends);
    const index = req.user.friends.findIndex(id => id.equals(reciever));
    if(index !== -1){
      return res.status(400).json({
        error :"Alwerdy friend"
      });
    }

    const lastIndex = recieverExits.pading_friends.findIndex(id => id.equals(req.user._id));
    if(lastIndex !== -1){
      return res.status(400).json({
        error :"alwerdy send request"
      });
    }
    recieverExits.pading_friends.push(sender);
    let  contant  = `${req.user.f_name} has sent you freind request`;
    const notification = new NotificationModel({sender,reciever,contant ,type:"friendRequest"});
    await notification.save();
    await recieverExits.save();

    return res.status(201).json({message : "freind request sent"});


  }
   catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.aceptFriendRequest = async (req,res) => {
  try{
    const {frendId} =req.body;
    const curUserId = req.user._id;

    

    const freindDeta = await User.findById(frendId);
    if(!freindDeta){
      return res.status(400).json({error:"no such user exites"});
    }


    const index = req.user.pading_friends.findIndex(id => id.equals(frendId));
    if(index !== -1){
      req.user.pading_friends.splice(index,1);
    }else{
        return res.status(400).json({error : "no any req from user"});
    }
    

   req.user.friends.push(frendId);
    freindDeta.friends.push(req.user._id);

    let  contant  = `${req.user.f_name} has acepted you freind request`;
    const notification = new NotificationModel({sender:req.user._id,reciever:frendId,contant ,type:"friendRequest"});
    await notification.save();

    await freindDeta.save();
    await req.user.save();

    return res.status(200).json({
   message:"Friend request accepted"
});
  }
   catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}


exports.getFreindList = async (req,res) => {
  try{

    let freiendList = await req.user.populate('friends');
    return res.status(200).json({
       friends :freiendList.friends 
    })
  }
   catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.paddingFreiendList = async (req,res) => {
  try{

    let paddingFreiendList = await req.user.populate('pading_friends');
    return res.status(200).json({
       paddingFriends:paddingFreiendList.pading_friends
    })
  }
   catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}

exports.removeFreindInList = async (req,res) => {
  try{
    const currentUserId = req.user._id;
    
    const {freindId} = req.params;
    console.log(freindId);
    const freindData = await User.findById(freindId);
    if(!freindData){
       return res.status(400).json({error:"no such user exites"});
      
      }

      // const index = req.user.friends.findIndex(id => id.equals(freindId));
      const index = req.user.friends.findIndex(id => id.equals(freindId));

      if(index !== -1){
          req.user.friends.splice(index,1);
      }else{
          return res.status(400).json({
            error:"no any request from user"
          })
      }

      const freindIndex = freindData.friends.findIndex(id => id.equals(currentUserId));

      if(freindIndex !== -1){
          freindData.friends.splice(freindIndex,1);
      }else{
          return res.status(400).json({
            error:"no any request from user"
          })
      }

      await req.user.save();
      await freindData.save();

      return res.status(200).json({message: "you bot are disconected"});

  }
  catch(err){
    console.error(err);
    res.status(500).json({error :"server error",message:err.message});

  }
}



