import axios from "axios";

const api= axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    withCredentials:true,
})

const generateInterviewReport = async ({ resume, selfDescription, jobDescription }) => {
    const formData = new FormData();
    if (resume) formData.append("resume", resume);
    if (selfDescription) formData.append("selfDescription", selfDescription);
    formData.append("jobDescription", jobDescription);

    try {
        const response = await api.post("/api/v1/interview", formData);
        return response.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || "Failed to generate interview report");
    }
};

const generateResume = async ({ resume, selfDescription, jobDescription }) => {
    const formData = new FormData();
    formData.append("resume", resume);   // resume ke liye file zaroori hai
    if (selfDescription) formData.append("selfDescription", selfDescription);
    formData.append("jobDescription", jobDescription);

    try {
        const response = await api.post("/api/v1/interview/resume", formData);
        return response.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || "Failed to generate resume");
    }
};

const downloadResumePdf = async (resume) => {
    try {
        const response = await api.post(
            "/api/v1/interview/resume/pdf",
            { resume },
            { responseType: "blob" }  
        );
        return response.data;
    } catch (err) {
        let message = "Failed to download PDF";
        try {
            const text = await err.response?.data?.text();
            message = JSON.parse(text).message || message;
        } catch {
        }
        throw new Error(message);
    }
};

const getInterviewReportById= async (interviewId)=>{
    try{
        const response = await api.get(`/api/v1/interview/report/${interviewId}`);          
        return response.data;
    }
    catch(err){
        throw new Error(err.response?.data?.message || "Failed to fetch interview report");
    }   
}

const getAllInterviewReports= async ()=>{
    try{
        const response = await api.get("/api/v1/interview");        
        return response.data;
    }
    catch(err){
        throw new Error(err.response?.data?.message || "Failed to fetch interview reports");
    }
}

export {generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResume, downloadResumePdf}