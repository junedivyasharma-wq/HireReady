import mongoose,{Schema} from "mongoose";

const userSchema= new Schema({
    username:{
        type:String,
        unique:[true,"Username already exists"],
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:[true,"Email already exists"],
    },

    password:{
        type:String,
        required:true,
    }
},{timestamps:true,})




export const User=mongoose.model("User",userSchema);