import jwt from "jsonwebtoken";
import Blacklist from "../model/blacklist.model.js";

const authUser=async(req,res,next)=>{
    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Unauthorized- token not provided"
        })
    }

    const blacklistedToken= await Blacklist.findOne({token});

    if(blacklistedToken){
        return res.status(401).json({
            message:"Unauthorized- token is blacklisted"
        })
    }

    try{
        const decoded= jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user=decoded;
        next();
    }catch(err){
        return res.status(401).json({
            "message":"Unauthorized- wrong token",
        })
    }


}

export default authUser;