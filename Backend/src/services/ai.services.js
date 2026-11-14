import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const apiKey = process.env.GOOGLE_GEN_API_KEY;
const ai = new GoogleGenAI({
    apiKey: apiKey,
});

if (!apiKey) {
    throw new Error("GOOGLE_GEN_API_KEY is not configured");
}

    const interviewReportSchema = z.object({
        matchScore: z.number().min(0).max(100).describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
        technicalQuestions: z.array(z.object({
            question: z.string().describe("The technical question that can be asked in the interview"),
            intention: z.string().describe("The intention of the interviewer behind asking this question"),
            answer: z.string().describe("Concise guidance on how to answer and the key points to cover; do not write a complete answer"),
        })).describe("Technical interview questions with their intention and suggested answer"),
        behavioralQuestions: z.array(z.object({
            question: z.string().describe("The behavioral question that can be asked in the interview"),
            intention: z.string().describe("The intention of the interviewer behind asking this question"),
            answer: z.string().describe("Concise guidance on how to answer and the key points to cover; do not write a complete answer"),
        })).describe("Behavioral interview questions with their intention and suggested answer"),
        skillGaps: z.array(z.object({
            skill: z.string().describe("The skill which the candidate is lacking"),
            severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
        })).describe("List of skill gaps in the candidate's profile along with their severity"),
        preparationPlan: z.array(z.object({
            day: z.number().describe("The day number in the preparation plan, starting from 1"),
            focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
            tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
        })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
        title: z.string().describe("The job title taken ONLY from the job description. Use the title stated in the job description if there is one; otherwise infer a short, generic title from the job description's responsibilities alone. Do NOT base it on the candidate's resume or skills. Never include a company name"),    });

    const resumeSchema = z.object({
    name: z.string().describe("Candidate's full name exactly as in the resume. Empty string if not found"),
    email: z.string().describe("Email from the resume. Empty string if not found"),
    phone: z.string().describe("Phone number from the resume. Empty string if not found"),
    location: z.string().describe("City and country from the resume. Empty string if not found"),
    links: z.array(z.string()).describe("GitHub, LinkedIn, portfolio links found in the resume. Empty array if none"),
    summary: z.string().describe("A 2-3 line summary tailored to the job, based only on facts from the resume and self description"),
    skills: z.array(z.string()).describe("Candidate's skills, most relevant to the job first. Only skills the candidate really has"),
    experience: z.array(z.object({
        company: z.string(),
        role: z.string(),
        duration: z.string(),
        bullets: z.array(z.string()).describe("Short bullet points starting with an action verb"),
    })).describe("Work experience or internships. Empty array if none"),
    projects: z.array(z.object({
        name: z.string(),
        bullets: z.array(z.string()).describe("Short bullet points starting with an action verb, mentioning the tech used"),
    })).describe("Projects, most relevant to the job first"),
    education: z.array(z.object({
        institute: z.string(),
        degree: z.string(),
        year: z.string(),
        cgpa: z.string().describe("CGPA or percentage exactly as written in the resume. Empty string if not mentioned"),
    })),
    certifications: z.array(z.string()).describe("Certifications from the resume. Empty array if none"),
    title: z.string().describe("The job title taken ONLY from the job description. Use the title stated in the job description if there is one; otherwise infer a short, generic title from the job description's responsibilities alone. Do NOT base it on the candidate's resume or skills. Never include a company name"),    });

    const resumeJsonSchema = z.toJSONSchema(resumeSchema);

    const interviewReportJsonSchema = z.toJSONSchema(interviewReportSchema);

    const generateResume = async ({ resume, selfDescription, jobDescription }) => {
        const prompt = `You are an expert resume writer. Rewrite the candidate's resume so that it is ATS-friendly and tailored to the job description.

            STRICT RULES:
            - Use ONLY information stated in the candidate's resume or self description.
            - The job description is ONLY for deciding which of the candidate's OWN stated skills and experience to put first and which keywords to use. NEVER copy responsibilities, requirements or skills from the job description as if the candidate did them.
            - NEVER invent or guess skills, companies, job titles, degrees, project names, certifications, dates, numbers or results.
            - If a detail is not stated (company name, university, degree type, dates, CGPA), return an empty string for it. NEVER use placeholders like "Company", "University" or "Internship Company".
            - Create an experience entry ONLY if a company or organization name is stated. Create a project entry ONLY if the project has a name or a specific description. If the source only mentions these in general terms, put them in the summary and skills, not in experience or projects.
            - Do not repeat the same fact in multiple sections.
            - Add a skill ONLY if it is explicitly named or clearly demonstrated by the candidate's own words. Do not add skills that appear only in the job description.
            - Do not make claims stronger than the source. "Interested" must not become "skilled", "basic" must not become "advanced", "worked on" must not become "led".
            - Bullet points: short, start with an action verb, no personal pronouns.
            - Put the most relevant skills and projects for the job first.
            - Use plain text only. No markdown, no emojis, no special symbols.
            - The "title" field must describe the job in the JOB DESCRIPTION, using only the job description. Ignore the candidate's own past job titles when filling "title".

            Resume: ${resume}
            Self Description: ${selfDescription}
            Job Description: ${jobDescription}`;

        const response = await ai.models.generateContent({
            model: "gemini-flash-lite-latest",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseJsonSchema: resumeJsonSchema,
            },
        });

        if (!response.text) throw new Error("AI returned an empty response");

        const result = resumeSchema.safeParse(JSON.parse(response.text));
        if (!result.success) throw new Error("AI returned an invalid resume", { cause: result.error });

        return result.data;
    };

    const generateInterviewReport = async ({ resume, selfDescription, jobDescription }) => {
        const prompt = `Generate an interview report for a candidate with the following details.
        For every technical and behavioral question, do not provide a complete written answer.
        Instead, provide only concise answer guidance and the key points the candidate should cover.
        Keep each answer field to 2-4 short sentences or bullet-style points.Set the "title" field using only the job description. Ignore the candidate's own past job titles.

        Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}`;

        const response = await ai.models.generateContent({
            model: "gemini-flash-lite-latest",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseJsonSchema: interviewReportJsonSchema,
            },
        });

        if (!response.text) {
            throw new Error("AI returned an empty response");
        }

        const parsedResponse = JSON.parse(response.text);
        const result = interviewReportSchema.safeParse(parsedResponse);

        if (!result.success) {
            throw new Error("AI returned an invalid report", { cause: result.error });
        }

        return result.data;
    };

export { generateInterviewReport, generateResume ,resumeSchema };
