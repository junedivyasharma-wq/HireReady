import mongoose, {Schema} from "mongoose";

const blacklistSchema= new Schema({
    token:{
        type:String,
        required:true,
        index:true,
    }
},{timestamps:true,})

blacklistSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 });

const Blacklist=mongoose.model("Blacklist",blacklistSchema);

export default Blacklist;