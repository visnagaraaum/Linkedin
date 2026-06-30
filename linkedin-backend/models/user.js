const mongoose = require('mongoose');

const UserSchema =  new mongoose.Schema({
    googleId:{
        type : String,
    },
    email :{
        type :String,
        require :true,
        unique: true
    },
    password : {
        type: String,

    },
    f_name: {
        type:String,
        default :""
    },

    headline: {
         type:String,
        default :""
    },
    curr_company: {
         type:String,
        default :""
    },
    curr_location:{
         type:String,
        default :""
    },
    profile_pic :{
         type:String,
        default :"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAACUCAMAAABSgr46AAAARVBMVEX6+vqPj4////+MjIzZ2dmcnJyIiIiCgoKFhYV8fHyqqqqZmZn09PR/f3+ysrLu7u69vb3T09Pi4uLLy8ujo6Po6OjFxcWBvEpeAAAElElEQVR4nO2d63KrIBCAdVEuoghq8v6PejBpmrSnqQrGZVO+6UzSf/lmYbnIYlFkMplMJpM5DgD/98H8z3sxK7XDaJta67purDu17+UIRWVKoQTnrCxLxrn/XtrhbSIJJ9MpXn6HK2n7d1CESv+gd5OsB+JxBBiYeqJ3RWnScYR2+t3v4miwf2Y44J62z0ekGGiGEcAsB/AjjJaiIhRarBT0ihO9hAMFW9NCbwhNTRGKjm0Q9ANHScvQR3CboM83mpQi6C1N9IpoCCmCWZ9k7qiRjKIfBwMEveKJjGKYoF91EDGEZnsnvCJojPxwCg2hb6ctBUUI9vOjIoV8ClV4CGkEEXSEIIUgxvTCSxCxBRYBE5pIr4jkh32IEyzL1KenMMQ10vRzDVgZaShc4oZRmXQm9WwKIYuKr6Q9OYW+izbskt7PgGoHw6S3iGGMb6Vd0run8ak09WQaO6O5GCY9qwlf/N6R52yIyR9ope+facZ4w8RHi/cf8dsdDLElfuftZ95+9bT1mdN/gqmvnqKTaZd0Kp232mI7YtdiOywQuxPFUt+J+gu7iZHNVKTeSGOzaer7UDNx05q0JzQfQBkeRD4REIwKoqAQQq84haZTSeMpdwE9D2unrMT+6WsJ3VOUFY0QFvOwHzI7pdJGr0zbFSWBofAO9HqropwSf3D4DRg2KsqJxkBxB4Z6i6Jo6JxpuwGnZn1GlYZaBGegNyvHRc5sQVBw3ngbV3VGUY9JPxT9DagMW3KUpU16C3gBH8aG/zZLlcw4mi30E+jHxnv8qOfja0aKKeYrAL2zNZPfsg7jkk3W0fe7cC0f1UxKyWf8J6uNdQPx9vkIQHuq3GitmbF2dFX/NhWkn8wFzm3b933bXr5nMplM5u8B+4Ot9AgU/VDtzZDO1Rl+cm2bqd6bqbEuic0pKMZGc872hzNtHH4c4WTK+LNsT2BSG+wwwhCw97vJscFdYMEpoKR5G9g7xS8XRN7t3+Ow5TKIxzOgP0KwZAxLcJcTwWsQaOei4ZAQzs+GkQzjz7CtRSEdI4LzQTEsO6TH30d1Qz9gIGVTaGJPy642REo12fAdDA/rh0jnUA40xIrhYbkUa2Z63HgosMZDF18+sg6sUqjYSz42GCKt8yH4PqitSLS1xVHjIVoNxlHDBV7d7B7VhmtQiNttxxgi1usd00wxzw7H37ezBtQ7eWLuZlsLbqFQ3OVs68DMM8UeVbFLcIP7aAb6VwcR/QI3sK+dfidwbWtMqdoyKRSz7XHJwFMQH1k88MpFVCIFl6HXBi+TzMXCr1JMRvBFAz8T6QjOfVHsPQeXLI0+eAMKvW8YlUnvEPh51es61sFViuWk0O4WRjVhy/wMFBXfYwqnWMIvEIKzjHVUZdoX1EDhyoj+yJVO2+8CDJMKCiQXyhApY4NirNXGAZIrNRGqYoO5tTZyraUPHjMVHb0bUPSuub4x77mbl+u0cekceN7G5UWOg7ON5qJTSggp5Fy5JjxKdYLp5uwuFV40/T6Aa0lX31eVG8eztefzOLpquBV4EY3ef3y+nPPxE/tHZTKZTCbzd/gHcV5Cml5e4QsAAAAASUVORK5CYII="
    },
    cover_pic :{
         type:String,
        default :"data:image/jpeg;base64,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"
    },
    about :{
         type:String,
        default :""
    },
    skills : {
        type :[String],
        default :[],
    },
    exprience : [{
        desigantion : {
            type :String,
        } ,
        comapany_name : {
            type :String,
        },
        duration : {
            type:String,
        },
        location :{
            type :String,
        },
    }],
    friends :[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',

    },
],
pading_friends : [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',

    },
],
resume :{
    type :String,
},


},{timestamps : true});

const UserModel = mongoose.model('user', UserSchema);
module.exports = UserModel;




