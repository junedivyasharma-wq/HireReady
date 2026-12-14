import express from "express";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import interviewRouter from "./routes/interview.routes.js";
import multer from "multer"; 

const app=express();

app.get("/health", (req, res) => res.status(200).send("ok"));

app.set("trust proxy", 1);
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials:true
}));
app.use("/api/v1/auth",authRouter);
app.use("/api/v1/interview",interviewRouter);

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError || err.message === "Only PDF files are allowed") {
        const message = err.code === "LIMIT_FILE_SIZE"
            ? "PDF must be under 3 MB"
            : err.message;
        return res.status(400).json({ message });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
});
export default app;
