import mongoose, {Schema} from "mongoose";

const blacklistSchema= new Schema({
    token:{
        type:String,
        required:true,
    }
},{timestamps:true,})

const Blacklist=mongoose.model("Blacklist",blacklistSchema);

export default Blacklist;