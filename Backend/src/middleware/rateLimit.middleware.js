import rateLimit from "express-rate-limit";

// For login and register
export const authLimiter = rateLimit({
    windowMs:  15 * 60 * 1000,   
    limit: 10,                  
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again after 15 minutes." },
});

// For the Gemini routes: protects your API quota
export const aiLimiter = rateLimit({
    windowMs: 15* 60 * 1000,  
    limit: 10,                 
    standardHeaders: "draft-7",
    legacyHeaders: false,
    keyGenerator: (req) => String(req.user.id),
    message: { message: "Hourly limit reached. Please try again later." },
});