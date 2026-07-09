const mongoose = require('mongoose');

const UserSchema= mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim:true
    },
    email: {
        type: String,
        required:true,
        unique:true,
        lowercase:true
    },
    password: {
        type: String,
        required:true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('user', UserSchema);
const UserData = new mongoose.Schema(
    {
        username:{
            type:String,
            required: true,
            unique: true,
            trim :true,
            minlength: 3,
            maxlenght:30
        },
        email:{
        type:String,
        required: true,
        unique: true,  
        lowercase: true,
        },
        password :{
            type: String,
            required: true,
            minlength: 6
        }
    },{
    timeStamp: true
}
)
module.exports = mongoose.model('userdata',UserData)