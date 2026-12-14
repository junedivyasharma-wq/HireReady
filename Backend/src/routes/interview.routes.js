import Router from "express";
import  authUser from "../middleware/auth.middleware.js";
import upload from "../middleware/multer.middleware.js";
import { aiLimiter } from "../middleware/rateLimit.middleware.js";
import { generateInterviewReportController, getInterviewReportById, getAllInterviewReports, generateResumeController, downloadResumePdfController} from "../controller/interview.controller.js";
const interviewRouter=Router();

interviewRouter.post("/",authUser,aiLimiter,upload.single("resume"),generateInterviewReportController);

interviewRouter.get("/report/:interviewId",authUser, getInterviewReportById);
interviewRouter.get("/",authUser, getAllInterviewReports);
interviewRouter.post("/resume", authUser, aiLimiter,upload.single("resume"), generateResumeController);
interviewRouter.post("/resume/pdf", authUser, downloadResumePdfController);

export default interviewRouter;