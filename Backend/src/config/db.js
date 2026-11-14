import mongoose from "mongoose";

const connectDb=async()=>{
    try{
        const connectionInstance= await mongoose.connect(`${process.env.MONGO_URI}`); 
        console.log(`MongoDB connected: ${connectionInstance.connection.host}`);
    }catch(error){
        throw new Error(" Error occured while connecting to db",error);
    }
}

export default connectDb;
