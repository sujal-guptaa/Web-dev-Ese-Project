import mongoose from 'mongoose';

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    phone:{
        type:String,
        required: true
    },
    password:{
        type:String,
        required: true
    },
    otp:String,
    otpExpiry:Date,
    isVerified:{
        type:Boolean,
        default:false
    },
    department:String,
    stream:String,
    semester:String,
    academicYear:{
        type:String,
        trim: true,
    },
    rollNumber:{
        type:String,
        trim: true,
    },
    isProfileCompleted:{
        type:Boolean,
        default:false
    },
    studentId:{
        type:String,
        unique:true,
        sparse:true
    },
    roles:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{
    timestamps:true
});

export default mongoose.model("User",userSchema);