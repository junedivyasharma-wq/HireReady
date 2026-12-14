HireReady

HireReady is an AI-powered interview preparation and ATS-friendly resume generation platform. It helps candidates prepare for a specific job by analyzing their resume and the job description, generating interview guidance, identifying skill gaps, and tailoring a resume using only the information provided by the candidate.

Live Demo





Frontend: https://hire-ready-tawny.vercel.app



Backend API: https://hireready-api-zb6t.onrender.com



Health Check: https://hireready-api-zb6t.onrender.com/health







Features



AI Interview Preparation





Generate a job-specific interview preparation report using a resume and job description.



Provide technical and behavioral interview questions.



Explain the intention behind each question and provide concise answer guidance.



Calculate a profile-to-job match score.



Identify skill gaps and classify their severity.



Generate a day-wise preparation plan.



Save reports so users can view their previous interview preparation history.



ATS-Friendly Resume Generation





Upload an existing resume in PDF format.



Generate a job-tailored resume using the resume, optional self-description, and job description.



Prioritize relevant skills and projects while keeping the content grounded in the candidate's provided information.



Preview the generated resume and download it as a PDF.



User Accounts





User registration and login.



Cookie-based authentication using JWT.



Protected routes for authenticated users.



User profile and interview report history.



Tech Stack







Area



Technologies





Frontend



React, Vite, React Router, Axios, CSS





Backend



Node.js, Express.js





Database



MongoDB, Mongoose





AI



Google GenAI SDK (Gemini)





Authentication



JWT, bcryptjs, cookie-parser





File Upload



Multer





PDF Processing & Generation



pdf-parse, PDFKit





Validation



Zod, zod-to-json-schema





Deployment



Vercel (Frontend), Render (Backend)



Application Flow





Register or log in to your account.



Enter the target job description.



Upload your resume in PDF format and/or provide a self-description, depending on the feature.



Generate an AI interview preparation report or an ATS-friendly resume.



Review the generated questions, answer guidance, match score, skill gaps, and preparation plan.



Download the generated resume as a PDF or revisit saved interview reports from your profile.



Screenshots



Login Page



Register Page



Home



Interview Plan



Resume



Project Structure

HireReady/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── model/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
└── Frontend/
    ├── public/
    ├── src/
    │   └── features/
    ├── .env.example
    └── package.json



Run Locally



Prerequisites





Node.js 20 or later



npm



A MongoDB database



A Google Gemini API key



1. Clone the repository

git clone <YOUR_GITHUB_REPOSITORY_URL>
cd HireReady



2. Configure and run the backend

cd Backend
npm install

Create a .env file in the Backend directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
GOOGLE_GEN_API_KEY=your_google_genai_api_key
FRONTEND_URL=http://localhost:5173

Start the backend:

npm run dev

The backend runs locally at http://localhost:5000.

3. Configure and run the frontend

Open another terminal:

cd Frontend
npm install

Create a .env file in the Frontend directory:

VITE_API_URL=http://localhost:5000

Start the frontend:

npm run dev

The frontend runs locally at http://localhost:5173.

Deployment

The application is deployed as two separate services.

Frontend — Vercel

Deploy the Frontend directory as the Vercel project root.





Framework preset: Vite



Root directory: Frontend



Build command: npm run build



Output directory: dist



Environment variable:

VITE_API_URL=https://YOUR-RENDER-BACKEND.onrender.com

Set the value to the deployed Render backend URL, without adding an API route suffix.

Backend — Render

Create a Web Service using the Backend directory as its root directory.





Root directory: Backend



Build command: npm install



Start command: npm start

Configure these environment variables in the Render dashboard:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
GOOGLE_GEN_API_KEY=your_google_genai_api_key
FRONTEND_URL=https://YOUR-VERCEL-DOMAIN.vercel.app

Render provides the PORT environment variable, which the backend reads automatically. The backend also exposes a health-check endpoint at /health.

After setting or changing environment variables, redeploy the relevant service if required. Make sure FRONTEND_URL exactly matches the deployed frontend origin so credentialed cross-origin requests and cookie-based authentication can work.

API Endpoints

All API endpoints are prefixed with /api/v1.

Authentication — /api/v1/auth







Method



Endpoint



Description





POST



/register



Register a user





POST



/login



Log in a user





POST



/logout



Log out a user





GET



/getme



Get the authenticated user's details



Interview Preparation — /api/v1/interview







Method



Endpoint



Description





POST



/



Generate and save an interview preparation report





GET



/



Get the authenticated user's interview reports





GET



/report/:interviewId



Get a specific interview report





POST



/resume



Generate an ATS-friendly resume





POST



/resume/pdf



Generate and download the resume as a PDF



Health Check







Method



Endpoint



Description





GET



/health



Check whether the backend is responding



Input Requirements





Resume uploads must be PDF files.



The maximum accepted PDF file size is 3 MB.



Interview preparation requires a job description and either a resume or a self-description.



ATS resume generation requires a PDF resume and a job description; a self-description is optional.



The job description must not exceed 6,000 characters.



The self-description must not exceed 3,000 characters.



Environment Variables



Backend







Variable



Purpose





PORT



Port used by the Express server; Render supplies this in deployment





MONGO_URI



MongoDB connection string





JWT_SECRET_KEY



Secret used to sign JWTs





GOOGLE_GEN_API_KEY



Google GenAI API key





FRONTEND_URL



Allowed frontend origin for credentialed CORS requests



Frontend







Variable



Purpose





VITE_API_URL



Base URL of the backend API

Never commit .env files or expose API keys, database credentials, or JWT secrets in the repository.

Available Scripts



Backend

npm run dev    # Start the development server with nodemon
npm start      # Start the production server



Frontend

npm run dev    # Start the Vite development server
npm run build  # Build the frontend for production
npm run preview
npm run lint



Security





Secrets are configured through environment variables.



Passwords are hashed using bcryptjs.



JWT-based authentication is used with cookies.



Protected backend routes require authentication.



File uploads are restricted to PDF files with a 3 MB size limit.



Author

Built by Divya Sharma.

License

This project is for learning and development purposes.
