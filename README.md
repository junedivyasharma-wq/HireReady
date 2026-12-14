# HireReady

HireReady helps candidates prepare for interviews based on a specific job description and create a tailored, ATS-friendly resume. It turns a candidate's resume or self-description and a target role into focused interview guidance, a skills-gap assessment, and an actionable preparation plan.

## Live Demo

The application is deployed with its frontend on Vercel and backend on Render.

- **Frontend (Vercel):** [hire-ready-tawny.vercel.app](https://hire-ready-tawny.vercel.app)
- **Backend (Render):** [hireready-api-zb6t.onrender.com](https://hireready-api-zb6t.onrender.com)
- **Backend health check:** [hireready-api-zb6t.onrender.com/health](https://hireready-api-zb6t.onrender.com/health) — returns `ok` when the backend is available.

## Features

### AI-Powered Interview Preparation

- Analyze a job description alongside an uploaded resume, a self-description, or both. At least one candidate profile input is required.
- Generate role-specific technical and behavioral interview questions.
- See why each question may be asked and concise answer guidance (not full scripted answers).
- Receive a candidate-to-job match score, identified skill gaps with severity, and a day-by-day preparation plan.
- Save generated interview reports and view a user's report history or an individual report later.

### ATS-Friendly Resume Generation

- Upload a resume as a PDF and optionally add a self-description.
- Generate a resume tailored to a job description, using the candidate's provided information to prioritize relevant skills and projects.
- View the generated resume result screen and download the tailored resume as a PDF. An in-app PDF preview is not implemented.
- Resume generations are not saved; download the result before leaving the page.

### Authentication

- Register and log in with an email address and password.
- Use JWT authentication stored in an HTTP-only cookie.
- Protect interview, resume, profile, and report-history routes.
- Keep interview reports associated with the authenticated user.

### Rate Limiting

The backend uses `express-rate-limit` with its default in-memory store:

- `authLimiter`: up to 10 requests per 15-minute window for registration and login.
- `aiLimiter`: up to 10 requests per user per 15-minute window for interview report and resume generation.

These limits help reduce brute-force attempts, excessive AI requests, and unnecessary Gemini API consumption. Since no shared rate-limit store is configured, counters are held in each backend process's memory; they reset when that process restarts and are not shared across multiple instances.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, React Router, Vite, Axios, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| AI integration | Google GenAI SDK (`@google/genai`), Gemini |
| Authentication and security | JWT (`jsonwebtoken`), `bcryptjs`, HTTP-only cookies, `express-rate-limit`, CORS |
| File handling and PDF generation | Multer, `pdf-parse`, PDFKit, Zod |
| Deployment | Vercel (frontend), Render (backend) |

## Application Workflow

1. A candidate registers or logs in. The backend sets a JWT in an HTTP-only cookie.
2. The candidate enters a job description and provides a resume PDF, a self-description, or both for interview preparation. A resume PDF is required for resume generation; a self-description is optional.
3. The frontend submits the inputs to the backend using credentialed requests. The backend validates the request, accepts PDF uploads in memory, and extracts resume text.
4. The backend sends the candidate information and job description to Gemini and validates the structured response.
5. Interview reports are saved in MongoDB and displayed with the match score, questions, skill gaps, and preparation plan. The candidate can later reopen reports from their history.
6. Tailored resume data is returned to the frontend for its result screen. The frontend can request a PDF from the backend and download it. Resume generations are not persisted.

## Screenshots

### Login

<img width="1906" height="962" alt="image" src="https://github.com/user-attachments/assets/486f4a5c-3ae2-4a1f-8bd2-e4180bfb58c7" />

### Registration

<img width="1882" height="962" alt="image" src="https://github.com/user-attachments/assets/73886dd2-15dd-4580-9a76-fbe02fc89c73" />

### Home

<img width="1652" height="937" alt="image" src="https://github.com/user-attachments/assets/68e32f60-3add-4e2e-94c9-0f374821af2c" />

### Interview Plan

<img width="1668" height="967" alt="image" src="https://github.com/user-attachments/assets/e014530e-87f4-4a42-bb02-86a0892291a5" />

### Resume

<img width="1410" height="877" alt="image" src="https://github.com/user-attachments/assets/6c245169-e0e5-42e0-9d91-3f04becaa41a" />

## Project Structure

```text
HireReady/
├── Backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection
│   │   ├── controller/      # Authentication and interview handlers
│   │   ├── middleware/      # Authentication, PDF upload, rate limiting
│   │   ├── model/           # User, report, and token blacklist schemas
│   │   ├── routes/          # Authentication and interview API routes
│   │   ├── services/        # Gemini-powered report and resume generation
│   │   ├── utils/           # Cookie options and PDF creation
│   │   ├── app.js           # Express app, CORS, and health check
│   │   └── index.js         # Environment loading, database, and server startup
│   ├── .env.example
│   └── package.json
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/        # Login, registration, profile, protected routes
│   │   │   ├── interview/   # Preparation, reports, resume, and API services
│   │   │   └── services/    # Authentication API
│   │   ├── style/           # Shared styles
│   │   ├── App.jsx
│   │   └── app.routes.jsx   # Client-side routes
│   ├── .env.example
│   ├── package.json
│   └── vercel.json          # SPA route rewrites
└── README.md
```

## Installation and Local Setup

### Prerequisites

- Node.js 20 or later
- npm
- A MongoDB database
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/junedivyasharma-wq/HireReady.git
cd HireReady
```

### 2. Configure and start the backend

Create `Backend/.env` using `Backend/.env.example` as a template, then set the backend variables described in [Environment Variables](#environment-variables).

```bash
cd Backend
npm install
npm run dev
```

The backend listens on `http://localhost:5000` by default. Check `http://localhost:5000/health` for the health response.

### 3. Configure and start the frontend

In a second terminal, create `Frontend/.env.local` using `Frontend/.env.example` as a template. Set `VITE_API_URL` to `http://localhost:5000`.

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). The backend's local `FRONTEND_URL` must match the frontend origin.

## Environment Variables

Do not commit `.env` files or put secrets in frontend variables. Vite variables prefixed with `VITE_` are included in the client bundle and must not contain secrets.

### Frontend

| Variable | Required | Purpose |
|---|---|---|
| `VITE_API_URL` | Yes | Base URL of the backend API, such as `http://localhost:5000` locally or the Render service URL in production. |

### Backend

| Variable | Required | Purpose |
|---|---|---|
| `PORT` | No | HTTP port. Defaults to `5000`; Render provides a port for the service. |
| `MONGO_URI` | Yes | MongoDB connection string used by Mongoose. |
| `JWT_SECRET_KEY` | Yes | Secret used to sign and verify JWTs. |
| `GOOGLE_GEN_API_KEY` | Yes | API key used by the Google GenAI SDK. |
| `FRONTEND_URL` | Required in production | Allowed frontend origin for credentialed CORS requests. Defaults to `http://localhost:5173` when unset. |
| `NODE_ENV` | Recommended in production | Set to `production` to enable secure, cross-site authentication cookies. |

## API Endpoints

All paths below are relative to the backend origin. Protected endpoints require the authenticated HTTP-only JWT cookie.

### Authentication

| Method | Route | Purpose | Access |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Register a user and set the authentication cookie. | Public; rate-limited |
| `POST` | `/api/v1/auth/login` | Authenticate a user and set the authentication cookie. | Public; rate-limited |
| `POST` | `/api/v1/auth/logout` | Blacklist the current token and clear the cookie. | Public |
| `GET` | `/api/v1/auth/getme` | Return the authenticated user's account details. | Protected |

### Interview Preparation

| Method | Route | Purpose | Access |
|---|---|---|---|
| `POST` | `/api/v1/interview` | Generate and save an interview report from a job description and resume PDF and/or self-description. | Protected; AI rate-limited |
| `GET` | `/api/v1/interview` | List the authenticated user's saved reports. | Protected |
| `GET` | `/api/v1/interview/report/:interviewId` | Retrieve one of the authenticated user's reports. | Protected |

### Resume Generation

| Method | Route | Purpose | Access |
|---|---|---|---|
| `POST` | `/api/v1/interview/resume` | Generate tailored resume data from a required resume PDF, job description, and optional self-description. | Protected; AI rate-limited |
| `POST` | `/api/v1/interview/resume/pdf` | Create and return a PDF from resume data submitted in the request body. | Protected |

### Health Check

| Method | Route | Purpose | Access |
|---|---|---|---|
| `GET` | `/health` | Return `ok` when the Express application is responding. | Public |

## Input Requirements

- Resume uploads must have the PDF MIME type and be no larger than 3 MB.
- Interview preparation requires a job description and either a resume PDF or a self-description.
- Resume generation requires a resume PDF and a job description; a self-description is optional.
- Job descriptions are limited to 6,000 characters and self-descriptions to 3,000 characters.

## Available Scripts

Run each command from its respective `Backend` or `Frontend` directory.

### Backend

| Script | Command | Purpose |
|---|---|---|
| `dev` | `npm run dev` | Start the backend with Nodemon. |
| `start` | `npm start` | Start the backend with Node.js. |
| `test` | `npm test` | Placeholder script that exits with an error; no test suite is configured. |

### Frontend

| Script | Command | Purpose |
|---|---|---|
| `dev` | `npm run dev` | Start the Vite development server. |
| `build` | `npm run build` | Create the production build in `dist/`. |
| `lint` | `npm run lint` | Run ESLint. |
| `preview` | `npm run preview` | Preview the production build locally. |

## Deployment Guide

### Frontend — Vercel

1. Import the repository into Vercel and set the project **Root Directory** to `Frontend`.
2. Use `npm run build` as the **Build Command** and `dist` as the **Output Directory**.
3. Set `VITE_API_URL` to `https://hireready-api-zb6t.onrender.com`.
4. Deploy. The included `vercel.json` rewrites application routes to `index.html` for client-side routing.

### Backend — Render

1. Create a Render web service from the repository and set its **Root Directory** to `Backend`.
2. Use `npm install` as the **Build Command** and `npm start` as the **Start Command**.
3. Configure `MONGO_URI`, `JWT_SECRET_KEY`, `GOOGLE_GEN_API_KEY`, and `FRONTEND_URL` in the Render environment. Set `FRONTEND_URL` to `https://hire-ready-tawny.vercel.app`. Set `NODE_ENV` to `production`; Render supplies `PORT`.
4. Make sure the configured MongoDB database is reachable by the Render service. The server connects to MongoDB before it starts listening.
5. Set the Vercel project's `VITE_API_URL` to the Render service origin, then redeploy the frontend so the value is included in its build.

The backend enables credentialed CORS for the single origin configured by `FRONTEND_URL`. In production, authentication cookies use `Secure` and `SameSite=None` so they can be sent between the deployed frontend and backend.

## Security

- Passwords are hashed with `bcryptjs` before being stored.
- JWTs expire after one day and are stored in HTTP-only cookies; production cookies use `Secure` and `SameSite=None`.
- Authentication middleware verifies tokens and rejects tokens recorded in the logout blacklist.
- Interview and resume routes are protected, and report queries are scoped to the authenticated user.
- `express-rate-limit` limits login/registration attempts and per-user AI generation requests.
- Multer accepts PDF MIME types only, enforces a 3 MB upload limit, and stores uploaded files in memory for processing.
- Secrets and service URLs are configured through environment variables. Frontend `VITE_` variables are public and must not contain secrets.
- CORS allows the configured `FRONTEND_URL` origin with credentials.

## Author

**Divya Sharma**

GitHub: [junedivyasharma-wq](https://github.com/junedivyasharma-wq)
