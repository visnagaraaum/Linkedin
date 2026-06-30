const mongoose = require('mongoose');
require('dotenv').config({path :"./config.env"});

const mongoUrl=process.env.MONGODB_URL;
console.log(mongoUrl);


mongoose.connect(mongoUrl).then((res) =>{
    console.log("database conected");
}).catch((e) =>{

    console.log(e);

})



