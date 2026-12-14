import { generateInterviewReport, generateResume, resumeSchema } from "../services/ai.services.js";
import { buildResumePdf } from "../utils/resumePdf.js";
import { interviewReport } from "../model/interviewReport.model.js";

import { PDFParse } from "pdf-parse";

const getResumeText = async (file) => {
    if (!file) return "";
    const parser = new PDFParse({ data: file.buffer });
    const parsed = await parser.getText();
    return parsed.text;
};

const generateInterviewReportController = async (req, res) => {
    try {

        const { selfDescription, jobDescription } = req.body;

        if (!req.file && !selfDescription) {
            return res.status(400).json({
                message: "Resume file or selfDescription is required",
            });
        }

        if (!jobDescription) {
            return res.status(400).json({
                message: "job description is required",
            });
        }
        
        if (jobDescription.length > 6000 || (selfDescription && selfDescription.length > 3000)) {
            return res.status(400).json({
                message: "Job description or self description is too long",
            });
        }

        const resumeText = await getResumeText(req.file);


        const generatedReport = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription,
        });

        const report = await interviewReport.create({
            user: req.user.id,
            resume: resumeText,
            SelfDescription: selfDescription,
            jobDescription,
            ...generatedReport,
        });

        return res.status(201).json({
            message: "Interview report created successfully",
            interviewReport: report,
        });
    } catch (error) {
        console.error("Error generating interview report:", error);

        return res.status(500).json({
            message: "Failed to create interview report",
        });
    }
};

const getInterviewReportById = async (req, res) => {
    try {
        const { interviewId } = req.params;
        if (!interviewId) {
            return res.status(400).json({
                message: "Interview ID is required",
            });
        }
        const report = await interviewReport.findOne({ _id: interviewId, user: req.user.id });
        if (!report) {
            return res.status(404).json({
                message: "Interview report not found",
            });
        }
        return res.status(200).json({
            message: "Interview report fetched successfully",
            interviewReport: report,
        });
    } catch (error) {
        console.error("Error fetching interview report:", error);
        return res.status(500).json({
            message: "Failed to fetch interview report",
        });
    }
};

const getAllInterviewReports= async (req,res)=>{
    try{
        const reports = await interviewReport.find({ user: req.user.id }).sort({ createdAt: -1 }).select("title matchScore createdAt")
        return res.status(200).json({
            message:"All interview reports fetched successfully",
            interviewReports:reports,
        })
    }catch(error){
        console.error("Error fetching all interview reports:", error);
        return res.status(500).json({
            message:"Failed to fetch all interview reports",
        })
    }
}

const generateResumeController = async (req, res) => {
    try {
        const { selfDescription , jobDescription } = req.body;

        if (!req.file) {
           return res.status(400).json({ message: "Resume PDF is required to generate a resume" });
        }
        if (!jobDescription) {
            return res.status(400).json({ message: "job description is required" });
        }
        if (jobDescription.length > 6000 || (selfDescription && selfDescription.length > 3000)) {
        return res.status(400).json({
            message: "Job description or self description is too long",
        });
        }

        const resumeText = await getResumeText(req.file);   

        const resume = await generateResume({
            resume: resumeText,
            selfDescription,
            jobDescription,
        });

        return res.status(201).json({
            message: "Resume generated successfully",
            resume,
        });
    } catch (error) {
        console.error("Error generating resume:", error);
        return res.status(500).json({ message: "Failed to generate resume" });
    }
};

const downloadResumePdfController = (req, res) => {
    try {
        
        const parsed = resumeSchema.safeParse(req.body.resume);

        if (!parsed.success) {
            return res.status(400).json({ message: "Invalid resume data" });
        }

        buildResumePdf(parsed.data, res);
    } catch (error) {
        console.error("Error building resume pdf:", error);
        if (!res.headersSent) {
            return res.status(500).json({ message: "Failed to create PDF" });
        }
    }
};
export {generateInterviewReportController, getInterviewReportById, getAllInterviewReports,generateResumeController, downloadResumePdfController}