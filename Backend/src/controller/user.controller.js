import {User} from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Blacklist from "../model/blacklist.model.js";
import { cookieOptions, clearCookieOptions } from "../utils/cookieOptions.js";

const registerUser=async(req,res)=>{
    const {username, email,password}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            "message":"Please provide  all the details",
        })
    }

    const user=await User.findOne({
         $or:[{username},{email}]
    });

    if(user){
        return res.status(400).json({
            "message":"User already exists, Pleas Login",
        })
    }

    const hashedPassword= await bcrypt.hash(password,10);
    const newUser= await User.create({
        username:username,
        email:email,
        password:hashedPassword,
    })

    const token=jwt.sign(
        {
            id:newUser._id,
            username:newUser.username
        },
        process.env.JWT_SECRET_KEY,
        {expiresIn: "1d"}
    )

    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
        user:{
            id:newUser._id,
            username:newUser.username,
            email:newUser.email,
        },
        message:"User registered successfully"
    })

}


const loginUser=async(req,res)=>{
    const {email, password}= req.body;

    if(!email || !password){
    return res.status(400).json({
        message:"Please provide email and password",
    })
    }

    const user= await User.findOne({email});

    if(!user){
        return res.status(404).json({
            message:"User does not exists",
        })
    }

    const isPasswordValid= await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid credentials",
        })
    }

    const token=jwt.sign(
        {
            id:user._id,
            username:user.username
        },
        process.env.JWT_SECRET_KEY,
        {expiresIn: "1d"}
    )



    res.cookie("token",token, cookieOptions);

    return res.status(200).json({
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
        },
        message:"User logged in successfully"
    })
}

const logoutUser= async(req,res)=>{
    const token= req.cookies.token;

    if(token){
        await Blacklist.create({token});
    }

    res.clearCookie("token", clearCookieOptions);

    return res.status(200).json({
        message:"User logged out successfully"
    })
}

const getMe= async(req,res)=>{
    const user= await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({
        user:{
            id:user._id,
            username: user.username,
            email: user.email,
        },
        "message":"User details fetched successfully"
    })

}
export {registerUser, loginUser, logoutUser, getMe};


