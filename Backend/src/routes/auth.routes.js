import {Router} from "express";
import { authLimiter } from "../middleware/rateLimit.middleware.js";
import { registerUser, loginUser, logoutUser, getMe} from "../controller/user.controller.js";
import authUser from "../middleware/auth.middleware.js";


const authRouter=Router();

authRouter.post("/register",authLimiter,registerUser);
authRouter.post("/login",authLimiter,loginUser);
authRouter.post("/logout",logoutUser);
authRouter.get("/getme",authUser,getMe);



export default authRouter;