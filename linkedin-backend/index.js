const express = require("express");
const app = express();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const {Server} =require('socket.io');
const http = require('http');

const server =http.createServer(app);
const io = new Server(server,{
   cors :{
     origin:"http://localhost:5174",
    methods:['GET','POST'],
    credentials: true 
   }
});



const port=8080;



// database conected
require("./connection.js");


require('dotenv').config({path :"./config.env"});


// midelware
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5174",
    credentials:true
}))

io.on('connection',(socket) =>{
    console.log("user connected");

    socket.on("jionConversation",(conversationId) =>{
        console.log(`user converstaion join id ${conversationId}`);
        socket.join(conversationId);
    });

    socket.on("sendMessage" ,(convId, messageDetails) =>{
        console.log("message set");
        io.to(convId).emit("reciveMessage", messageDetails);
        
    })
});


const UserRoute = require("./routes/user.js");
const PostRoute = require("./routes/post.js");
const NotificationRoute = require("./routes/notification.js");
const CommentRoute = require("./routes/comment.js");
const ConversationRoute = require("./routes/Conversation.js");
const MessageRoute = require("./routes/message.js");



app.use("/api/auth",UserRoute);
app.use("/api/post",PostRoute);
app.use("/api/notification" ,NotificationRoute);
app.use("/api/comment" ,CommentRoute);
app.use("/api/conversation" ,ConversationRoute);
app.use("/api/message",MessageRoute);


app.get("/" ,(req,res) =>{
    res.send("hello");
})


server.listen(port, () => {
    console.log("server started");
})

    

