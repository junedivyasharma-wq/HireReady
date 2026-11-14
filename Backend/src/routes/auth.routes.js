import {Router} from "express";
import { registerUser, loginUser, logoutUser, getMe} from "../controller/user.controller.js";
import authUser from "../middleware/auth.middleware.js";


const authRouter=Router();

authRouter.post("/register",registerUser);
authRouter.post("/login",loginUser);
authRouter.post("/logout",logoutUser);
authRouter.get("/getme",authUser,getMe);



export default authRouter;