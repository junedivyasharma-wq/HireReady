# HireReady

HireReady is an AI-powered career preparation platform that helps users prepare for interviews and create job-specific ATS-friendly resumes.

## Screenshots

### Login Page
<img width="1906" height="962" alt="image" src="https://github.com/user-attachments/assets/486f4a5c-3ae2-4a1f-8bd2-e4180bfb58c7" />

### Register Page
<img width="1882" height="962" alt="image" src="https://github.com/user-attachments/assets/73886dd2-15dd-4580-9a76-fbe02fc89c73" />

### Home
<img width="1652" height="937" alt="image" src="https://github.com/user-attachments/assets/68e32f60-3add-4e2e-94c9-0f374821af2c" />

### Interview Plan
<img width="1668" height="967" alt="image" src="https://github.com/user-attachments/assets/e014530e-87f4-4a42-bb02-86a0892291a5" />

### Resume
<img width="1410" height="877" alt="image" src="https://github.com/user-attachments/assets/6c245169-e0e5-42e0-9d91-3f04becaa41a" />


## Features

- User registration and login
- Secure cookie-based authentication
- Generate personalised interview preparation plans
- Generate technical and behavioural interview questions
- Receive interview scores and preparation guidance
- Upload resumes in PDF format
- Generate ATS-friendly resumes based on a job description
- Download generated resumes as PDF files
- View previous interview reports
- User profile and report history

## Tech Stack

### Frontend

- React
- React Router
- Vite
- Axios
- CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Google GenAI
- Multer
- PDFKit
- Zod

## Project Structure

```text
Gen-ai/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── model/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── Frontend/
    ├── src/
    │   ├── features/
    │   ├── style/
    │   └── App.jsx
    ├── public/
    ├── .gitignore
    └── package.json
```

## Prerequisites

Make sure you have the following installed:

- Node.js 18 or later
- npm
- MongoDB database
- Google GenAI API key

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd Gen-ai
```

### Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
GOOGLE_GEN_API_KEY=your_google_genai_api_key
```

Start the backend development server:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### Frontend setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

## Main API Routes

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Log in a user |
| POST | `/api/v1/auth/logout` | Log out a user |
| GET | `/api/v1/auth/getme` | Get the authenticated user |

### Interview Preparation

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/interview` | Generate an interview preparation report |
| GET | `/api/v1/interview` | Get all interview reports |
| GET | `/api/v1/interview/report/:interviewId` | Get a specific interview report |

### ATS Resume

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/interview/resume` | Generate an ATS-friendly resume |
| POST | `/api/v1/interview/resume/pdf` | Download the generated resume as a PDF |

## Resume Upload Requirements

- Only PDF files are accepted
- Maximum file size: 3 MB
- A resume is required for ATS resume generation
- Interview preparation can use a resume, self-description, or both

## Frontend Routes

| Route | Description |
|---|---|
| `/login` | Login page |
| `/register` | Registration page |
| `/` | Interview preparation and ATS resume generation |
| `/interview/:interviewId` | Interview report |
| `/resume` | Generated ATS resume |
| `/profile` | User profile and report history |

## Environment Variables

The following variables are required by the backend:

- `PORT` — Backend server port
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET_KEY` — Secret used to sign authentication tokens
- `GOOGLE_GEN_API_KEY` — Google GenAI API key

Never commit your `.env` file or expose API keys publicly.

## Available Scripts

### Backend

```bash
npm run dev
```

### Frontend

```bash
npm run dev
```

## Security Notes

- Keep all secrets inside environment variables.
- Do not commit `.env` files.
- Use a strong and unique JWT secret.
- Do not share API keys in screenshots, documentation, or public repositories.
- Replace placeholder environment values before running the application.

## Author
 
Built by [Divya Sharma](https://github.com/junedivyasharma-wq).

## License

This project is for learning and development purposes.
