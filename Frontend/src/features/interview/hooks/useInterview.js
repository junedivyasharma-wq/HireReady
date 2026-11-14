import {generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResume as generateResumeApi, downloadResumePdf} from "../services/interview.api.js";
import {useContext, useState} from "react";
import {InterviewContext} from "../interview.context.jsx";

export const useInterview=()=>{
    const context= useContext(InterviewContext);
    const {loading, setLoading, report, setReport, reports, setReports}= context;

    const generateReport = async ({ jobDescription, selfDescription, resume }) => {
        setLoading(true);
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resume });
            setReport(response.interviewReport);
            return response.interviewReport;
        } finally {
            setLoading(false);
        }
    };

    const getReportById = async (interviewId) => {
        setLoading(true);
        try {
            const response = await getInterviewReportById(interviewId);
            setReport(response.interviewReport);
            return response.interviewReport;
        } finally {
            setLoading(false);
        }
    };

    const getReports = async () => {
        setLoading(true);
        try {
            const response = await getAllInterviewReports();
            setReports(response.interviewReports);
            return response.interviewReports;
        } finally {
            setLoading(false);
        }
    };

    const generateResume = async ({ jobDescription, selfDescription, resume }) => {
        const response = await generateResumeApi({ jobDescription, selfDescription, resume });
        return response.resume;
    };

    const downloadResume = async (resume) => {
    return await downloadResumePdf(resume);
    };
    return { loading, report, reports,generateReport, getReportById, getReports, generateResume, downloadResume };
}