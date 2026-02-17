# ATS-Based Resume Shortlisting System

A premium, full-stack application for HR teams to shortlist candidates using AI-powered skill matching and ATS scoring.

## Features

- **Admin Dashboard**: Create jobs with specific skill weights and manage applicants.
- **Candidate Portal**: Upload PDF resumes and get instant ATS scores.
- **AI Scoring Engine**: Calculates skill match % and ATS relevance using `pdf-parse`.
- **Premium UI**: Modern glassmorphism design with `framer-motion` animations.

## Tech Stack

- **Frontend**: React.js, Vite, Framer Motion, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: Local DB (NeDB) - *No setup required!*
- **Parsing**: pdf-parse

## How to Run

### 1. Prerequisites
- Node.js installed

### 2. One-Step Setup & Run
From the **root folder**, run:
```bash
npm install
npm run dev
```

This will automatically:
1.  Install necessary root dependencies (`concurrently`).
2.  Start the **Backend** on `http://localhost:5000`.
3.  Start the **Frontend** on `http://localhost:3000`.

### 3. Alternative (Separate Terminals)
If you prefer running them separately:
- **Backend**: `cd backend && npm run dev`
- **Frontend**: `cd frontend && npm run dev`

## Default Admin Credentials
You can register as an admin using the registration page. Simply select "HR / Admin" from the dropdown.
